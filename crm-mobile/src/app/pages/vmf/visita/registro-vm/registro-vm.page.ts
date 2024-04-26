import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { RepresentanteServices } from 'src/app/services/representanteServices';
import { VisitaServices } from 'src/app/services/visitaServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-registro-vm',
  templateUrl: './registro-vm.page.html',
  styleUrls: ['./registro-vm.page.scss'],
})
export class RegistroVMPage extends BasePage implements OnInit {
  
  currentVisita:any;
  currentArticulo:any={};
  inventario:any[];
  articulos: any[]=[];
  editando:boolean;
  agregando:boolean;
  detalleUnidad:any;
  constructor(ac: AlertController, 
    private route: Router,
    public actionSheetController: ActionSheetController, public representanteService: RepresentanteServices, 
    public catalogService:CatalogServices,private notificationService: NotificationServices,public visitaService:VisitaServices,
    private headerService: HeaderServices) {
    super(ac);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
        if(catalogName=='inventario'){
          this.inventario = this.catalogService.getCatalogByName(catalogName);
        }
    });
    this.representanteService.onCurrentVisitaSet().subscribe(me=>{
      this.currentVisita=me;
      console.log(me);
      this.currentVisita.lineas=[];
      this.currentArticulo={};
      this.setDetalleUnidad();
    });
    this.headerService.onPageChanged().subscribe(page=>{
      if(page='/tabs/registrarVisitaDetalle'){
        if(VisitaServices.cacheVisita && VisitaServices.cacheVisita.lineas){
          this.currentVisita=VisitaServices.cacheVisita;
          VisitaServices.cacheVisita={};
          this.setDetalleUnidad();
          console.log(this.currentVisita);
        }
      }
    });
    this.notificationService.onItemEdit().subscribe(me=>{
      this.currentVisita=me;
      console.log(me);
    });
  }

  ngOnInit() {
    this.inventario = this.catalogService.getCatalogByName('inventario');
    this.extraerArticulosDeInventario();
    //console.log(this.inventario);
  }
  setDetalleUnidad(){
    if(this.currentVisita.tipoUnidad=='medico'){
      const medicos = this.catalogService.getCatalogByName('medicos');
      this.detalleUnidad=medicos.find(m=>m.id==this.currentVisita.idUnidad);
    }
    if(this.currentVisita.tipoUnidad=='farmacia'){
      const farmacias = this.catalogService.getCatalogByName('farmacias');
      this.detalleUnidad=farmacias.find(m=>m.id==this.currentVisita.idUnidad);
    }
  }
  extraerArticulosDeInventario(){
    if(this.inventario && this.inventario.length>0){
      this.inventario.forEach(item=>{
        this.articulos.push({
          id: item.idArticulo,
          name: item.articulo + ' ('+item.cantidad+' Und)',
          stock: item.cantidad,
        });
      });
    };
  }
  agregar(){//solo para el efecto visual... se agrega en guardar artículo
    this.agregando=true;
  }
  guardarArticulo(){
    if(!this.articuloValido())
      return;
    let linea = ObjectUtils.getObjectCopy(this.currentArticulo);
    if(!linea.id){ //inserción
      if(!this.existeArticulo()){
        linea.id=StringUtils.getUnicKey();
        this.currentVisita.lineas.push(linea);
      }
    }else{//actualizacion
      var index=this.currentVisita.lineas.findIndex(l=>l.id==linea.id);
      this.currentVisita.lineas[index]=linea;
    } 
    this.cancelar();
  }
  onArticuloChange(e){
    if(this.currentArticulo && this.currentArticulo.articulo && this.currentArticulo.articulo.name){
      this.editando=true;
    }
  }
  cancelar(){
    this.currentArticulo={};
    this.currentArticulo.articulo={};
    this.currentArticulo.articulo.name=null;
    this.editando=false;
    this.agregando=false;
  }
  articuloValido(){
    if(!this.currentArticulo.articulo){
      this.show('Debe seleccionar el artículo a agregarse!!');
      return false;
    }
    if(!this.currentArticulo.cantidad || this.currentArticulo.cantidad<=0){
      this.show('Debe ingresar una cantidad válida');
      return false;
    }
    const stock = this.currentArticulo.articulo.stock;
    if(this.currentArticulo.cantidad > stock){
      this.show('La cantidad registrada es superior al stock existente de '+stock+' Und.!!');
      return false;
    } 
    return true;
  }
  existeArticulo(){
    for(let l of this.currentVisita.lineas){
      if(this.currentArticulo.articulo.id === l.articulo.id){
        this.show('Ya está registrado este artículo. Si desea puede modificar la cantidad registrada!!');
        return true;
      }
    }
    return false;
  }
  edit(linea){
    this.currentArticulo=linea;
    this.editando=true;
  }
  deseaBorrar(linea){
    this.opcionesBorrar(linea);
  }
  async opcionesBorrar(linea) {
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
          this.borrar(linea);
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
  borrar(linea){
    const index = this.currentVisita.lineas.findIndex(l=>l.id==linea.id);
    this.currentVisita.lineas.splice(index,1);
  }
  guardar(){
    if(!this.visitaValida())
      return;
    if(!this.currentVisita.key)
      this.currentVisita.key = StringUtils.getUnicKey();
    console.log(this.currentVisita);
    let call=this.notificationService.onItemCacheSaved().subscribe(me=>{
      call.unsubscribe();
      console.log(me);
      this.quitarVisitaDePendientesPorVisitar();
      this.show("Se ha Guardado la visita exitosamente. Recuerde Sincronizarla para que se registre en planta central!!");
      this.encerarPantalla();
      this.route.navigateByUrl('tabs/home');
    });
    this.notificationService.saveItemOnCache(this.currentVisita,'visitas');
  }
  visitaValida(){
    if(!this.currentVisita.lineas || this.currentVisita.lineas.length==0){
      this.show('Debe registrar al menos un artículo en la visita!!');
      return false;
    }
    if(!this.currentVisita.comentario){
      this.show('El comentario de la visita es obligatorio!!');
      return false;
    }
    return true;
  }
  quitarVisitaDePendientesPorVisitar(){
    const catalogoVisitasPendientes = this.catalogService.getCatalogByName('visitasPendientes');
    let visitasPendientes=ObjectUtils.getObjectCopy(catalogoVisitasPendientes);
    console.log(catalogoVisitasPendientes);
    if(visitasPendientes.diasCiclo){
      visitasPendientes.diasCiclo.forEach(dc => {
        if(dc.rutas && dc.rutas.length>0){
          const index = dc.rutas.findIndex(r=>
            r.idUnidadVisita==this.currentVisita.idUnidadVisita
            && r.tipo==this.currentVisita.tipoUnidad);
          if(index > -1){
            dc.rutas.splice(index,1);
          }
        }
      });
    }
    console.log(visitasPendientes);
    this.catalogService.setLocalCatalog('visitasPendientes', visitasPendientes);
  }
  encerarPantalla(){
    console.log('encerar pantalla!!')
    this.currentVisita={};
    this.currentVisita.lineas=[];
    this.currentArticulo={};
  }

}
