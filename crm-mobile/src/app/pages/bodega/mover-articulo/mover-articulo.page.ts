import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { listeners } from 'process';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { UserServices } from 'src/app/services/userServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { threadId } from 'worker_threads';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-mover-articulo',
  templateUrl: './mover-articulo.page.html',
  styleUrls: ['./mover-articulo.page.scss'],
})
export class MoverArticuloPage extends BasePage implements OnInit {
  ms: any={};
  bodegas: any[]=[];
  errorCant: string=null;
  errorBodegaDestino: string=null;
  errorUbicacionDestino: string=null;
  ubicacionCantidadDesde: any=null;
  ubicacionesYDetArticulo: any={};
  bodegasDestino: any[]=[];
  catalogUbicaciones: any[]=[];
  transfiriendo:boolean=false;
  currentUbicacionCantidadHasta:any={};
  editingUbicacionCantidadHasta:boolean=false;
  constructor(ac: AlertController, public bodegaService: BodegaServices, 
    public catalogService: CatalogServices, public userService:UserServices) {
    super(ac);
    this.setCatalogos();
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='bodegasConUbicaciones'){
        this.setCatalogoBodega();
        console.log("Actualizado Bodegas");
      }
      if(catalogName=='ubicaciones'){
        this.setCatalogoUbicaciones();
        if(this.ms && this.ms.Lote)
          this.getUbicacionesYDetArticuloPorLote(this.ms.Lote);
        console.log("Actualizado Ubicaciones");
      }
    });
   }

  ngOnInit() {
  }
  setCatalogos(){
    this.setCatalogoBodega();
    this.setCatalogoUbicaciones();
  }
  setCatalogoBodega(){
    this.bodegasDestino=[];
    let me=this.catalogService.getCatalogByName('bodegasConUbicaciones');
    if(me && me.Error){
      this.show('Error: catalogo bodegas '+me.Error);
    }else{
      this.bodegasDestino=me.Bodegas;
      me.Bodegas.forEach(bodega=>{
        this.bodegas.push({
          "name": bodega
        });
      });
    }
  }
  setCatalogoUbicaciones(){
    this.catalogUbicaciones=[];
    let me=this.catalogService.getCatalogByName('ubicaciones');
    if(me && me.Error){
      this.show('Error: catalogo bodegas '+me.Error);
    }else{
      this.catalogUbicaciones=me.Ubicaciones;
    }
  }
  loteArticuloChange(e){
    if(e && e.detail){
      const me=e.detail.value;
       //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
      console.log(ConfigUtils.urlConsultaLoteArticulo);
      if(StringUtils.contains(me, ConfigUtils.urlConsultaLoteArticulo)){
        console.log(me);
        //this.ms.Lote = StringUtils.replace(me, ConfigUtils.urlConsultaLoteArticulo,'');
        this.ms.Lote = me.replace(ConfigUtils.urlConsultaLoteArticulo,'');
        console.log(this.ms.Lote);
        this.getUbicacionesYDetArticuloPorLote(this.ms.Lote);
      }
    }
  }
  getUbicacionesYDetArticuloPorLote(lote){
    console.log(lote);
    this.bodegaService.getUbicacionesYDetArticuloPorLote(lote).subscribe(me=>{
      if(me.Error){
        this.show(me.Error);
      }else{
        this.ubicacionesYDetArticulo=me;
        this.ms.CodArticulo=this.ubicacionesYDetArticulo.CodArticulo;
      }
    });
  }
  guardarUbicacionCantidadHasta(){
    if(this.ms && this.validCurrentUbicacionCantHasta()){
      if(!this.ms.UbicacionesCantidadHasta){
        this.ms.UbicacionesCantidadHasta=[];
      }
      const uch=ObjectUtils.getObjectCopy(this.currentUbicacionCantidadHasta);
      console.log(uch); 
      if(!uch.key){//nuevo
        uch.key=StringUtils.getUnicKey();
        this.ms.UbicacionesCantidadHasta.push(uch);
      }else{//actualizar
        var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==uch.key);
        this.ms.UbicacionesCantidadHasta[index]=uch;
      }
      console.log(this.ms);
      this.cancelEditUbicacionCantHasta();
    }
  }
  cancelEditUbicacionCantHasta(){
    this.errorBodegaDestino=null;
    this.errorCant=null;
    this.errorUbicacionDestino=null;

    this.currentUbicacionCantidadHasta={};
    this.editingUbicacionCantidadHasta=false;
  }
  validCurrentUbicacionCantHasta(){
    this.errorBodegaDestino=null;
    this.errorCant=null;
    this.errorUbicacionDestino=null;
       
    if(this.ms && !this.ms.CodBodegaHasta){
      this.errorBodegaDestino="La Bodega destino es requerida";
      return false;
    }
    if(!this.validarUbicacion()){
      return false;
    }
    if(!this.validarCantidad(this.currentUbicacionCantidadHasta.Cantidad))
      return false;
    
    return true;
  }
  editUbicacionCantidadHasta(key){
    console.log(key)
    var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==key);
    console.log(index);
    this.currentUbicacionCantidadHasta=ObjectUtils.getObjectCopy(this.ms.UbicacionesCantidadHasta[index]);
    this.editingUbicacionCantidadHasta=true;
  }
  deleteUbicacionCantidadHasta(key){
    console.log(key)
    var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==key);
    console.log(index);
    this.ms.UbicacionesCantidadHasta.splice(index,1);
  }
  validarCantidad(cant){
    if(!cant || cant<=0){
      this.errorCant="La Cantidad debe ser mayor 0";
      return false
    }
    const cantEnOtrasUbicaciones = this.getCantEnOtrasUbicaciones();
    if(this.ubicacionCantidadDesde && (cant+cantEnOtrasUbicaciones) > this.ubicacionCantidadDesde.Cantidad){
      this.errorCant="La suma de las Cantidades no puede mayor de la ubicación seleccionada ("+this.ubicacionCantidadDesde.Cantidad+")";
      return false;
    }
    return true;
  }
  clearUbicacionHasta(){
    this.errorUbicacionDestino=null;
    this.currentUbicacionCantidadHasta.Ubicacion=null;
  }
  getCantEnOtrasUbicaciones(){
    var ms=0;
    if(this.ms && this.ms.UbicacionesCantidadHasta && this.currentUbicacionCantidadHasta){
      this.ms.UbicacionesCantidadHasta.forEach(uch=>{
        if(uch.key!=this.currentUbicacionCantidadHasta.key)
         ms+=uch.Cantidad;
      });
    }
    return ms;
  }
  ubicacionDestinoChange(e){
    if(e && e.detail){
      const me=e.detail.value;
      if(StringUtils.contains(me, ConfigUtils.urlConsultaUbicacion)){
        this.currentUbicacionCantidadHasta.Ubicacion=me.replace(ConfigUtils.urlConsultaUbicacion,'');
        this.currentUbicacionCantidadHasta.Ubicacion=this.ms.CodBodegaHasta+"-"+this.currentUbicacionCantidadHasta.Ubicacion;
      }
    }
  }
  valid(){
    console.log(this.ms);
    if(!this.ms.Lote){
      this.show("Lote Requerido!!");
      return false;
    }
    if(!this.ms.CodArticulo){
      this.show("Artículo Requerido!!");
      return false;
    }
    if(!this.ms.CodBodegaDesde){
      this.show("Bodega de origen Requerida!!");
      return false;
    } 
    if(!this.ms.UbicacionDesde){
      this.show("Ubicacion de origen Requerida!!");
      return false;
    }
    if(!this.ms.UbicacionesCantidadHasta || this.ms.UbicacionesCantidadHasta.length==0){
      this.show("Debe registrar la(s) ubicacion(es) de destino!!");
      return false;
    }
    return true;
  }
  validarUbicacion(){
    const ubicacionHasta=this.currentUbicacionCantidadHasta.Ubicacion;
    if(!ubicacionHasta){
      this.errorUbicacionDestino="La ubicación destino es requerida";
      return false;
    }
    if(!this.existeUbicacion(ubicacionHasta)){
      this.errorUbicacionDestino="La ubicación registrada no existe en SAP";
      return false;
    }
    if(this.ubicacionCantidadDesde.Ubicacion == ubicacionHasta){
      this.errorUbicacionDestino="La ubicación destino no puede ser igual a la de origen!!";
      return false;
    }
    return true;
  }
  existeUbicacion(ubicacion){
    for(let item of this.catalogUbicaciones){
      if(item==ubicacion)
        return true;
    }
    //TODO: validar contra el catálogo de ubicaciones
    return false;
  }
  ubicacionCantDesdeChange(e){
    const uc=e.detail.value;
    const matriz=uc.Ubicacion.split('-');
    if(matriz)
      this.ms.CodBodegaDesde=matriz[0];
    this.ms.UbicacionDesde=uc.Ubicacion;
  }
  clearLote(){
    this.ms={};
    this.ubicacionesYDetArticulo={};
    this.ubicacionCantidadDesde={};
  }
  transferir(){
    if(!this.valid()){
      return;
    }
    this.ms.Responsable=this.userService.currentUser.Nombre;
    console.log(this.ms);
    this.transfiriendo=true;
    this.bodegaService.transferirEntreUbicaciones(this.ms).subscribe(me=>{
      this.transfiriendo=false;
      if(me){ 
        if(me.Error){
          this.show("Error: "+me.Error);
        }else{
          this.show("Transferencia Exitosa ver en SAP registro TS Num: "+me.DocNum);
          this.ms={};
          this.ubicacionCantidadDesde={};
          this.ubicacionesYDetArticulo={};
        }
      }else{
        this.show("ups... algo salió mal");
      }
    });
  }
}
