import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { UserServices } from 'src/app/services/userServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-registro-em',
  templateUrl: './registro-em.page.html',
  styleUrls: ['./registro-em.page.scss'],
})
export class RegistroEMPage extends BasePage implements OnInit {
  pedido: any;
  asignacionLote:any;
  editingAL: boolean=false;
  errorFabricante: string;
  errorLoteFabricante: string;
  errorFechaFab: string;
  errorFechaVen: string;
  errorCantidad: string;
  errorBultos: string;
  errorFechaRetest: string;
  errorUbicacionDestino: string;
  guardandoEnSap: boolean=false;
  pedidoGuardado: boolean=false;
  mostrarQr: boolean=false;
  cantidadPendiente: number;
  currentAsignacionLote: any={};

  constructor(ac: AlertController, 
      public actionSheetController: ActionSheetController,
      private headerService: HeaderServices, private bodegaService: BodegaServices,
      private catalogService: CatalogServices, private route: Router, private userservice: UserServices) {
    super(ac);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogProveedoresEM'){
        this.sincronizarCatalogo('catalogProveedores'); //en la pagina del listado de proveedores con pedidos, se actualiza
      }
    });
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/registroEm'){
        this.iniciarPedido();
      }
    }); 
    this.iniciarPedido();
    
  }
  iniciarPedido(){
    this.pedido=BodegaServices.currentPedido;
    console.log(this.pedido);
    
    this.pedido.Lineas.forEach(l => {
      l.id=StringUtils.getUnicKey();
      //se inicializan los lotes
      l.AsignacionesLote=[];
    });
    this.iniciarAsignacionLote();
    this.pedidoGuardado=false;
  }
  iniciarAsignacionLote(){
    this.asignacionLote={};
  }
  ngOnInit() {}
  guardarAsignacionLote(linea){
    console.log(linea);
    if(!this.asignacionLoteValida(linea)){
      this.show("Por favor corriga los errores de registro antes de agregar!!");
      return;
    }
    this.pedido.Lineas.forEach(l=>{
      if(l.id==linea.id){ // si corresponde al articulo a editarse
        let esNuevo=false;
        if(!this.asignacionLote.id){
          esNuevo=true;
          this.asignacionLote.id=StringUtils.getUnicKey();
        }
        l.CantidadPendiente-=this.asignacionLote.Cantidad;
        if(esNuevo)        
          l.AsignacionesLote.push(this.asignacionLote);
        else{
          var index=l.AsignacionesLote.findIndex(al=>al.id==this.asignacionLote.id);
          l.AsignacionesLote[index]=this.asignacionLote;
          this.editingAL=false;
        }
        console.log(l.AsignacionesLote);
        this.iniciarAsignacionLote();
      }
    });
    console.log(this.pedido);
  }
  cancelar(linea){
    this.editingAL=false;
    linea.CantidadPendiente-=this.asignacionLote.Cantidad;
    this.iniciarAsignacionLote();
  }
  clearUbicacionHasta(){
    this.errorUbicacionDestino=null;
  }
  editAsignacionLote(linea, idAsignacionLote){
    this.editingAL=true;
    this.setAsignacionLote(linea, idAsignacionLote);
    linea.CantidadPendiente += this.asignacionLote.Cantidad;
  }
  setAsignacionLote(linea, idAsignacionLote){
    var tmpAL=linea.AsignacionesLote.find(al=>al.id==idAsignacionLote);
    this.asignacionLote=ObjectUtils.getObjectCopy(tmpAL);
  }
  printQr(linea, al){
    this.mostrarQr=true;
    console.log('printQr');
    console.log(linea);
    console.log(al);
    this.currentAsignacionLote=al;
    this.currentAsignacionLote.CodArticulo=linea.CodArticulo;
    this.currentAsignacionLote.Articulo=linea.Articulo;
    this.currentAsignacionLote.UnidadMedida=linea.UnidadMedida;
    this.currentAsignacionLote.FechaFabricacion=this.getFechaLegible(this.currentAsignacionLote.FechaFabricacion);
    this.currentAsignacionLote.FechaVencimiento=this.getFechaLegible(this.currentAsignacionLote.FechaVencimiento);
    this.currentAsignacionLote.FechaRetest=this.getFechaLegible(this.currentAsignacionLote.FechaRetest);
    console.log(this.currentAsignacionLote);
    this.mostrarQr=true;
  }
  getFechaLegible(fecha){
    if(fecha && fecha.length>=10){
      fecha=fecha.substring(0,10);
    }
    return fecha;
  }
  closeModalQr(){
    this.mostrarQr=false;
  }
  deseaBorrar(linea, idAsignacionLote){
    this.presentActionSheet(linea, idAsignacionLote);
  }
  async presentActionSheet(linea, idAsignacionLote) {
    if(!linea)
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
          this.deleteAsignacionLote(linea, idAsignacionLote);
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
  deleteAsignacionLote(linea, idAsignacionLote){
    console.log(idAsignacionLote);
    console.log(linea);
    if(linea && linea.AsignacionesLote && linea.AsignacionesLote.length>0){
      const index=linea.AsignacionesLote.findIndex(al=>al.id==idAsignacionLote)
      console.log(index);
      const al=linea.AsignacionesLote[index];
      console.log(al);
      linea.AsignacionesLote.splice(index,1);
      linea.CantidadPendiente+=al.Cantidad;
      this.iniciarAsignacionLote();
    }
  }
   loteFabChange(e){
    this.errorLoteFabricante=null;
  }
  cantidadChange(e, linea, codArticulo){
    if(linea.CodArticulo!=codArticulo)
      return;
    this.errorCantidad=null;
    const cantidad=e.detail.value;
    if(cantidad>linea.CantidadPendiente){
      this.errorCantidad="* La cantidad a ingresar no puede ser mayor que la pendiente";
    }
  }
  fechaFabChange(e, linea, codArticulo){
    if(linea.CodArticulo!=codArticulo)
      return;
    this.errorFechaFab=null;
    const hoy=this.getHoy();
    if(e.date>hoy){
      this.errorFechaFab="* La Fecha de fabricación no puede ser mayor a hoy";
    }
  }
  fechaVenChange(e, linea, codArticulo){
    if(linea.CodArticulo!=codArticulo)
      return;
    this.errorFechaVen=null;
    if(this.asignacionLote.FechaFabricacion>e.dateValue){
      this.errorFechaVen = "* La Fecha de Vencimiento debe ser mayor a la de Fabricación";
    }
  }
  fechaRetestChange(e, linea, codArticulo){
    if(linea.CodArticulo!=codArticulo)
      return;
    this.errorFechaRetest=null;
    if(this.asignacionLote.FechaVencimiento>e.dateValue){
      this.errorFechaRetest = "* La Fecha de Retest debe ser mayor a la de Vencimiento";
    }
  }
  onUbicacionDestinoChange(ubicacion, linea){
    //extraigo el código de la bodega
    if(!ubicacion)
      return;
    let matriz=ubicacion.split('-')
    if(matriz.length>0)
      linea.CodBodega=matriz[0];
  }
  datosEnCamposRequeridos(lote){
    this.errorFabricante=null;
    this.errorLoteFabricante=null;
    this.errorCantidad=null;
    this.errorBultos=null;
    this.errorFechaFab=null;
    this.errorFechaVen=null;
    this.errorUbicacionDestino=null;
    if(!this.asignacionLote.Fabricante){
      this.errorFabricante="* El Farbricante es requerido";
      return false;
    }
    if(!this.asignacionLote.LoteFabricante){
      this.errorLoteFabricante="* El Lote del Farbricante es requerido";
      return false;
    }
    if(!this.asignacionLote.Cantidad || this.asignacionLote.Cantidad<1){
      this.errorCantidad="* La Cantidad debe se un valor superior a cero";
      return false;
    }
    if(!this.asignacionLote.Bultos || this.asignacionLote.Bultos<1){
      this.errorBultos="* La Cantidad de bultos debe se un valor superior a cero";
      return false;
    }
    if(this.esMateriaPrima(lote) && !this.asignacionLote.FechaFabricacion){
      this.errorFechaFab="* La Fecha de Fabricación es requerida";
      return false;
    }
    
    if(new Date(this.asignacionLote.FechaFabricacion) > new Date(StringUtils.getCurrentDate())){
      this.errorFechaFab="* La Fecha de Fabricación no puede ser superior a la fecha actual!!";
      return false;
    }

    if(this.esMateriaPrima(lote)){
      if(!this.asignacionLote.FechaVencimiento){
        this.errorFechaVen="* La Fecha de Vencimiento es requerida";
        return false;
      }
      if(new Date(this.asignacionLote.FechaFabricacion)>new Date(this.asignacionLote.FechaVencimiento)){
        this.errorFechaVen = "* La Fecha de Vencimiento debe ser mayor a la de Fabricación";
        return false;
      }
    }
    if(!this.asignacionLote.Ubicacion){
      this.errorUbicacionDestino="La ubicación es requerida!!";
      return false;
    }
    return true;
  }
  esMateriaPrima(lote){
    if(lote && lote.CodArticulo){
      const prefijo=lote.CodArticulo.substring(0,3);
      console.log(prefijo);
      if(prefijo=='105' || prefijo=='110' || prefijo=='106' || prefijo=='111')
        return true; 
    }
    return false;
  }
  asignacionLoteValida(lote){
    if(!this.datosEnCamposRequeridos(lote))
      return false;
    if(this.errorCantidad)
      return false;  
    if(this.errorFechaFab)
      return false;
    if(this.errorFechaVen)
      return false;
    if(this.errorFechaRetest)
      return false;
    return true;    
  }
  getHoy(){
    var hoy=new Date();
    hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
    return hoy;
  }
  validoParaRegistrarEnSap(){
    // si tiene al menos una asignacion lote
    for(let l of this.pedido.Lineas){
      if(l.AsignacionesLote && l.AsignacionesLote.length>0)
        return true;
    } 
    this.show('Por lo menos debe ingresar un artículo del pedido!!');
    return false;
  }
  tieneCantidadesPendientes(){
    for(let linea of this.pedido.Lineas){
      if(linea.CantidadPendiente>0)
        return true;
    }
    return false;
  }
  sincronizarCatalogo(catalogName){
    this.catalogService.syncCatalog(catalogName, [catalogName]);
  }
  registrarEnSap(){
    if(!this.validoParaRegistrarEnSap())
      return;
    console.log(this.pedido);
    this.guardandoEnSap=true;
    this.bodegaService.guardarEntradaMercanciaPorCompra(this.pedido).subscribe(me=>{
      this.guardandoEnSap=false;
      console.log(me);
      if(me){
        if(me.Error)
          this.show(me.Error);
        else{
          this.pedido=me;
          this.bodegaService.entradaMercanciaCompraSave.next(this.tieneCantidadesPendientes()); //para que se actualice los pedidos y proveedores en la pagina anterior
          this.sincronizarCatalogo('catalogProveedoresEM');
          const msg="Se Ingresó la mercancía en SAP correctamente con el numero: "+me.DocNumEntradaMercancia;
          this.show(msg);
          this.userservice.log(msg);
          this.pedidoGuardado=true;  
          this.editingAL=false;
        }
      }
    },error=>{
      this.guardandoEnSap=false;
      if(error && error.message)
        this.show(error.message);
      else
        this.show('error de conexión');
    });
  }
}
