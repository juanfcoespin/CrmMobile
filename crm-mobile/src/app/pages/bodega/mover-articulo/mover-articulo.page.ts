import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { listeners } from 'process';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { UserServices } from 'src/app/services/userServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { threadId } from 'worker_threads';
import { BasePage } from '../../basePage';
import { renderHiddenInput } from '@ionic/core/dist/types/utils/helpers';
import { ar } from 'date-fns/locale';
import { error } from 'console';

@Component({
  selector: 'app-mover-articulo',
  templateUrl: './mover-articulo.page.html',
  styleUrls: ['./mover-articulo.page.scss'],
})

export class MoverArticuloPage extends BasePage implements OnInit {
  @ViewChild("qrArticulo") input: ElementRef;
  ms: any={};
  desde: any={};
  cargando: boolean=false;
  bodegas: any[]=[];
  ubicacionesYDetArticulo: any={};
  bodegasDestino: any[]=[];
  transfiriendo:boolean=false;
  currentMovimiento:any={};
  editingMovimiento:boolean=false;
  constructor(
    ac: AlertController, 
    public actionSheetController: ActionSheetController,
    public bodegaService: BodegaServices, 
    public catalogService: CatalogServices, 
    public userService:UserServices) {
    super(ac);
   }

  ngOnInit() {}

  // Todos los lotes que empiezan por H corresponden a Producto Terminado (PT).
  // Para estos lotes se requiere registrar la cantidad de bultos a transferir hacia SAP (OWTR.U_CantBultos).
  esLoteProductoTerminado(): boolean {
    const rawLote = this.ubicacionesYDetArticulo?.Lote || this.ms?.Lote || '';
    const lote = rawLote.split('&')[0].trim();
    return lote.toUpperCase().startsWith('H');
  }

  soloEnteros(e: any): boolean {
    const charCode = (e.which) ? e.which : e.keyCode;
    // Solo permitir números del 0 al 9 (códigos ASCII 48 a 57). Bloquear punto, coma, signos, etc.
    if (charCode < 48 || charCode > 57) {
      e.preventDefault();
      return false;
    }
    return true;
  }

  cantBultosChange(e: any) {
    if (this.currentMovimiento && this.currentMovimiento.CantidadBultos !== undefined && this.currentMovimiento.CantidadBultos !== null && this.currentMovimiento.CantidadBultos !== '') {
      const valorStr = this.currentMovimiento.CantidadBultos.toString();
      if (valorStr.includes('.') || valorStr.includes(',')) {
        this.currentMovimiento.CantidadBultos = parseInt(valorStr, 10) || null;
      }
    }
  }
 
  loteArticuloChange(loteYcodArticulo){
    console.log(loteYcodArticulo);
    this.getUbicacionesYDetArticuloPorLote(loteYcodArticulo);
  }
  getUbicacionesYDetArticuloPorLote(loteYcodArticulo){
    this.cargando=true;
    this.bodegaService.getUbicacionesYDetArticuloPorLote(loteYcodArticulo).subscribe(me=>{
      this.cargando=false;
      console.log(me);
      if(me.Error){
        this.show(me.Error);
      }else{
        this.ubicacionesYDetArticulo=me;
        this.ms.CodArticulo=this.ubicacionesYDetArticulo.CodArticulo;
      }
    }, error=>{
      this.cargando=false;
      console.log(error);
      if(error && error.message)
        this.show(error.message);
    });
  }
  validarUbicacion(){
    if(this.desde.Ubicacion == this.currentMovimiento.UbicacionHasta){
      this.show("La ubicación destino no puede ser igual a la de origen!!");
      return false;
    }
    return true;
  }
  cantMovimientoCorrecta(){
    if(!this.currentMovimiento.Cantidad){
      this.show("Debe registrar la cantidad!!");
      return false;
    }
    if(this.currentMovimiento.Cantidad<=0){
      this.show("La cantidad registrada debe ser > 0 !!");
      return false;
    }
    // Validación de bultos para Producto Terminado (lotes que empiezan por H)
    if(this.esLoteProductoTerminado()){
      if(this.currentMovimiento.CantidadBultos === undefined || this.currentMovimiento.CantidadBultos === null || this.currentMovimiento.CantidadBultos === ''){
        this.show("Debe registrar la cantidad de bultos para el lote de Producto Terminado!!");
        return false;
      }
      const bultos = Number(this.currentMovimiento.CantidadBultos);
      if(bultos <= 0){
        this.show("La cantidad de bultos para el lote de Producto Terminado debe ser > 0 !!");
        return false;
      }
      if(!Number.isInteger(bultos)){
        this.show("La cantidad de bultos debe ser un número entero!!");
        return false;
      }
    }
    let cantEnMovimientos=0;
    this.ms.movimientos.filter(p=>p.UbicacionDesde==this.desde.Ubicacion).forEach(m=>cantEnMovimientos+=m.Cantidad);
    cantEnMovimientos+=this.currentMovimiento.Cantidad;
    if(cantEnMovimientos>this.desde.CantUbicacion){
      const msg='La cantidad seleccionada y sus movimientos no puede ser mayor a la cantidad origen: '+this.desde.Ubicacion+': ('+this.desde.CantUbicacion+')';
      this.show(msg);
      return false;
    }
    return true;
  }
  movimientoValido(){
    if(!this.ms.movimientos){
      this.ms.movimientos=[];
    }
    if(!this.validarUbicacion()){
      return false;
    }
    if(!this.cantMovimientoCorrecta())
      return false;
    return true;
  }
  guardarUbicacionCantidadHasta(rqr){
    if(this.ms && this.movimientoValido()){
      const movimiento=ObjectUtils.getObjectCopy(this.currentMovimiento);
      movimiento.CodBodegaDesde = this.desde.CodBodegaDesde;
      movimiento.UbicacionDesde = this.desde.Ubicacion;
      // Para lotes de Producto Terminado (lotes 'H'), se guarda la cantidad de bultos para OWTR.U_CantBultos
      if(this.esLoteProductoTerminado()){
        const bultos = parseInt(this.currentMovimiento.CantidadBultos, 10) || 0;
        movimiento.CantidadBultos = bultos;
        movimiento.U_CantBultos = bultos;
      } else {
        delete movimiento.CantidadBultos;
        delete movimiento.U_CantBultos;
      }
      if(!movimiento.key){//nuevo
        movimiento.key=StringUtils.getUnicKey();
        this.ms.movimientos.push(movimiento);
      }else{//actualizar
        var index=this.ms.movimientos.findIndex(p=>p.key==movimiento.key);
        this.ms.movimientos[index]=movimiento;
      }
      this.cancelEditUbicacionCantHasta(rqr);
    }
  }
  cancelEditUbicacionCantHasta(rqr){
    this.currentMovimiento={};
    this.editingMovimiento=false;
    rqr.clearQr();
  }
  editUbicacionCantidadHasta(key){
    var index=this.ms.movimientos.findIndex(p=>p.key==key);
    this.currentMovimiento=ObjectUtils.getObjectCopy(this.ms.movimientos[index]);
    this.editingMovimiento=true;
    this.seleccionarDesde(this.currentMovimiento.UbicacionDesde);
  }
  seleccionarDesde(ubicacion){
    if(this.ubicacionesYDetArticulo && this.ubicacionesYDetArticulo.UbicacionesCantidad &&  this.ubicacionesYDetArticulo.UbicacionesCantidad.length>0){
      this.desde=this.ubicacionesYDetArticulo.UbicacionesCantidad.filter(p=>p.Ubicacion==ubicacion)[0];
    }
  }
  deseaBorrar(key){
    this.presentActionSheet(key);
  }
  async presentActionSheet(key) {
    if(!key)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          
          console.log('delete');
          this.deleteUbicacionCantidadHasta(key);
        }
      }, {
        text: 'Cancelar',
        icon: 'close',
        role: 'cancel',
        handler: () => {}
      }]
    });
    await actionSheet.present();
  }
  deleteUbicacionCantidadHasta(key){
    console.log(key)
    var index=this.ms.movimientos.findIndex(p=>p.key==key);
    console.log(index);
    this.ms.movimientos.splice(index,1);
  }
  getCantEnOtrasUbicaciones(){
    var ms=0;
    if(this.ms && this.ms.movimientos && this.currentMovimiento){
      this.ms.movimientos.forEach(uch=>{
        if(uch.key!=this.currentMovimiento.key)
         ms+=uch.Cantidad;
      });
    }
    return ms;
  }
  valid(){
    if(!this.ms.Lote){
      this.show("Lote Requerido!!");
      return false;
    }
    if(!this.ms.CodArticulo){
      this.show("Artículo Requerido!!");
      return false;
    }
    if(!this.ms.movimientos){
      this.show("Debe registrar algún movimiento!!");
      return false;
    }
    if(!this.ms || !this.ms.movimientos || this.ms.movimientos.length==0){
      this.show("Debe registrar al menos un movimiento");
      return false;
    }
    // Verificación de bultos para lotes de Producto Terminado (lotes 'H')
    if (this.esLoteProductoTerminado()) {
      for (let m of this.ms.movimientos) {
        const bultos = Number(m.CantidadBultos);
        if (!bultos || bultos <= 0) {
          this.show("Todos los movimientos para lotes de Producto Terminado (lotes 'H') deben tener Cantidad de Bultos > 0!!");
          return false;
        }
        if (!Number.isInteger(bultos)) {
          this.show("Todos los movimientos para lotes de Producto Terminado (lotes 'H') deben tener Cantidad de Bultos entera!!");
          return false;
        }
      }
    }
    return true;
  }
  ubicacionCantDesdeChange(e){
    const uc=e.detail.value;
    console.log(uc);
    if(uc && uc.CantUbicacion)
      this.currentMovimiento.Cantidad=uc.CantUbicacion
    if(uc && uc.Ubicacion){
      const matriz=uc.Ubicacion.split('-');
      if(matriz)
        this.desde.CodBodegaDesde=matriz[0];
    }
  }
  clearLote(){
    console.log('clear');
    this.ubicacionesYDetArticulo={};
    this.desde={};
    this.currentMovimiento={};
    if (this.ms) {
      this.ms.movimientos = [];
      delete this.ms.U_CantBultos;
      delete this.ms.CantidadBultos;
    }
  }
  async transferir(){
    console.log(this.ms);
    if(!this.valid()){
      return;
    }
    this.ms.Responsable=this.userService.currentUser.Nombre;
    // Para lotes de Producto Terminado (lotes 'H'), se totalizan los bultos para la cabecera OWTR (U_CantBultos)
    if (this.esLoteProductoTerminado()) {
      const totalBultos = this.ms.movimientos.reduce((sum, m) => sum + (Number(m.CantidadBultos) || 0), 0);
      this.ms.U_CantBultos = totalBultos;
      this.ms.CantidadBultos = totalBultos;
    } else {
      delete this.ms.U_CantBultos;
      delete this.ms.CantidadBultos;
    }
    console.log(this.ms);
    var me = await this.getContenidoUbicacionDestino();
    console.log(me);
    if(me){
      this.preguntarTransferir(me.cantidad, me.articulo, me.ubicacion)
    }else{
      this.confirmarTransferencia();
    }   
  }
  async getContenidoUbicacionDestino(){
    if(!this.ms.movimientos || this.ms.movimientos.length==0)
      return null;
    for(let mov of this.ms.movimientos){
      var me = await this.bodegaService.getContenidoUbicacion(mov.UbicacionHasta);
      if(me && me.Items && me.Items.length>0){
        var item = me.Items[0];
        return {
          articulo: item.Articulo,
          cantidad: item.Cantidad +' '+ item.UnidadMedida,
          ubicacion: mov.UbicacionHasta
        };
      }
    }
    return null;
  }
  confirmarTransferencia(){
    this.transfiriendo=true;
    this.bodegaService.transferirEntreUbicaciones(this.ms).subscribe(me=>{
      this.transfiriendo=false;
      if(me){ 
        if(me.Error){
          this.show("Error: "+me.Error);
        }else{
          const msg="Transferencia Exitosa ver en SAP registro TS Num: "+me.DocNum;
          this.show(msg);
          this.userService.log(msg);
          this.ms={};
          this.ubicacionesYDetArticulo={};
          this.desde={};
          this.currentMovimiento={};
        }
      }else{
        this.show("ups... algo salió mal");
      }
    },error=>{
      this.transfiriendo=false;
      if(error)
        this.show(error.message);
      else{
        this.show("Error relacionado con la red o el servicio de TS");
      }
    });
  }
  async preguntarTransferir(cantidad, articulo, ubicacion) {
    if(!articulo || !ubicacion)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Ya existe '+ cantidad+' de '+ articulo+' en la ubicación '+ubicacion+'. Está seguro de transferir a este destino?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Transferir',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          this.confirmarTransferencia();
        }
      }, {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {}
      }]
    });
    await actionSheet.present();
  }
}
