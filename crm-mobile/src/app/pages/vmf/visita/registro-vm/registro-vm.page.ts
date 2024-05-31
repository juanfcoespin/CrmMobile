import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { PhotoService } from 'src/app/services/photo.service';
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
  currentEspecialidad:any={};
  currentControlExhibicion:any={};
  inventario:any[];
  articulos: any[]=[];
  especialidades: any[]=[];

  articulosCE: any[]=[]; //control de exhibición
  tipoCE: string[]=['Producto en Percha', 'Alquileres', 'Competencia'];
  estadoArticuloCE: string[]=['Bueno', 'Malo'];
  editando:boolean;
  editandoCE:boolean;
  detalleUnidad:any;
  tipoArticulo:any[]=[];
  tipoArticuloSeleccionado:string;
  tituloUnidad:string;
  constructor(ac: AlertController, 
    private route: Router,
    private photoService: PhotoService,
    public actionSheetController: ActionSheetController, public representanteService: RepresentanteServices, 
    public catalogService:CatalogServices,private notificationService: NotificationServices,public visitaService:VisitaServices,
    private headerService: HeaderServices) {
    super(ac);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
        if(catalogName=='inventario'){
          console.log("actualizo inventario registro VM");
          this.setInventario();
        }
    });
    this.photoService.onPhotoTaked().subscribe(photoData=>{
      this.currentControlExhibicion.foto=photoData;
    });

    this.representanteService.onCurrentVisitaSet().subscribe(me=>{
      console.log("cuando la página anterior es visitas");
      this.setCurrentVisita(me);
    });
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl == '/tabs/registrarVisitaDetalle'){
        if(VisitaServices.cacheVisita && VisitaServices.cacheVisita.lineas){
          let me = ObjectUtils.getObjectCopy(VisitaServices.cacheVisita) ;
          VisitaServices.cacheVisita={};
          this.setCurrentVisita(me);
        }
      }
    });
    this.notificationService.onItemEdit().subscribe(me=>{
      this.currentVisita=me;
    });
  }
  onEspecialidadChange(e){
    this.extraerArticulosDeInventario();
    var articulosPorEspecialidad=[];
    if(this.tipoArticuloSeleccionado=='Muestra Médica'){
      console.log(this.currentEspecialidad);
      if(!this.currentEspecialidad)
        return;
      
      this.articulos.forEach(a=>{
        if(a.especialidades){
          a.especialidades.forEach(idEspecialidad=>{
            if(idEspecialidad==this.currentEspecialidad.id)
              articulosPorEspecialidad.push(a);
          });
        }
      });
      console.log(this.articulos);
      console.log(articulosPorEspecialidad);
      this.articulos=articulosPorEspecialidad;
      console.log(this.articulos);
    }
  }
  setCurrentVisita(me){
    this.currentArticulo={};
    this.currentVisita=me;
    console.log(this.currentVisita);
    switch(me.tipoUnidad){
      case 'medico':
        this.tituloUnidad="Médico";
        break;
      case 'farmacia':
        this.tituloUnidad="Farmacia";
        break;

    }
    this.setDetalleUnidad();
  }
  setInventario(){
    this.especialidades = this.catalogService.getCatalogByName('especialidades');
    this.inventario = this.catalogService.getCatalogByName('inventario');
    console.log(this.inventario);
    this.inventario = this.inventario.filter(item=>item.tipoArticulo!='Producto Terminado');
    this.extraerArticulosDeInventario();
  }
  ngOnInit() {
    this.setInventario();
    this.inventario.forEach(item=>{
      if(!this.tipoArticulo.includes(item.tipoArticulo))
        this.tipoArticulo.push(item.tipoArticulo);
    })
  }
  setDetalleUnidad(){
    if(this.currentVisita.tipoUnidad=='medico'){
      const medicos = this.catalogService.getCatalogByName('medicos');
      this.detalleUnidad=medicos.find(m=>m.id==this.currentVisita.idUnidad);
      console.log(this.detalleUnidad);
      if(this.detalleUnidad){
        this.currentEspecialidad={id: this.detalleUnidad.especialidad_id, name:this.detalleUnidad.especialidad};
        console.log(this.currentEspecialidad);
      }
        

    }
    if(this.currentVisita.tipoUnidad=='farmacia'){
      const farmacias = this.catalogService.getCatalogByName('farmacias');
      this.detalleUnidad=farmacias.find(m=>m.id==this.currentVisita.idUnidad);
    }
  }
  onTipoProductoChange(e){
    console.log(this.tipoArticuloSeleccionado);
    this.extraerArticulosDeInventario();
    console.log(this.articulos);
  }
  extraerArticulosDeInventario(){
    console.log("extraer articulos");
    console.log(this.inventario);
    this.articulos=[];
    if(this.inventario && this.inventario.length>0){
      let dataSource=[];
      console.log(this.tipoArticuloSeleccionado);
      if(this.tipoArticuloSeleccionado)
        dataSource=this.inventario.filter(item=>item.tipoArticulo==this.tipoArticuloSeleccionado);
      else
        dataSource = this.inventario;
      dataSource.forEach(item=>{
        this.articulos.push({
          id: item.idArticulo,
          name: item.articulo + ' ('+item.cantidad+' Und)',
          especialidades: item.especialidades,
          stock: item.cantidad,
        });
      });
      console.log(this.articulos);
    };
  }
  agregarArticuloVisita(){
    if(!this.tipoArticuloSeleccionado){
      this.show("Debe seleccionar el tipo de artículo!!");
      return;
    }

    this.headerService.setViewBackButtonChange(false);
    this.editando=true;
  }
  agregarArticuloCE(){
    if(!this.currentControlExhibicion.tipoCE){
      this.show("Debe selecciona el tipo exhibición!!")
      return;
    }
    this.headerService.setViewBackButtonChange(false);
    this.editandoCE=true;
  }
  guardarArticulo(){
    if(!this.articuloValido())
      return;
    let linea = ObjectUtils.getObjectCopy(this.currentArticulo);
    if(!linea.id){ //inserción
      linea.id=StringUtils.getUnicKey();
      this.currentVisita.lineas.push(linea);
    }else{//actualizacion
      var index=this.currentVisita.lineas.findIndex(l=>l.id==linea.id);
      this.currentVisita.lineas[index]=linea;
    } 
    this.cancelar();
  }
  guardarArticuloCE(){
    if(!this.currentVisita.lineasCE)
      this.currentVisita.lineasCE=[];
    if(!this.articuloCEValido())
      return;
    let linea = ObjectUtils.getObjectCopy(this.currentControlExhibicion);
    
    if(!linea.id){ //inserción
      linea.id=StringUtils.getUnicKey();
      this.currentVisita.lineasCE.push(linea);
    }else{//actualizacion
      var index=this.currentVisita.lineasCE.findIndex(l=>l.id==linea.id);
      this.currentVisita.lineasCE[index]=linea;
    } 
    console.log(this.currentVisita);
    this.cancelarCE();
  }
  onArticuloChange(e){
    if(this.currentArticulo && this.currentArticulo.articulo && this.currentArticulo.articulo.name){
      this.editando=true;
    }
  }
  onArticuloCEChange(e){
    if(this.currentControlExhibicion && this.currentControlExhibicion.articulo && this.currentControlExhibicion.articulo.name){
      this.editandoCE=true;
    }
  }
  cancelar(){
    this.currentArticulo={};
    this.currentArticulo.articulo={};
    this.currentArticulo.articulo.name=null;
    this.editando=false;
    this.headerService.setViewBackButtonChange(true);
  }
  cancelarCE(){
    this.currentControlExhibicion={};
    this.editandoCE=false;
    this.headerService.setViewBackButtonChange(true);
  }
  articuloValido(){
    if(!(this.currentArticulo.articulo && this.currentArticulo.articulo.name)){
      this.show('Debe seleccionar el artículo a agregarse!!');
      return false;
    }
    if(this.existeArticulo(this.currentVisita.lineas, this.currentArticulo.articulo, this.currentArticulo.id))
      return false;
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
  articuloCEValido(){
    console.log(this.currentControlExhibicion);
    if(!(this.currentControlExhibicion.articulo && this.currentControlExhibicion.articulo.name)){
      this.show('Debe seleccionar el artículo a agregarse!!');
      return false;
    }
    if(this.existeArticulo(this.currentVisita.lineasCE, this.currentControlExhibicion.articulo, this.currentControlExhibicion.id))
      return false;
    
    if(!this.currentControlExhibicion.cantidad){
      this.show('Debe registrar la cantidad!!');
      return false;
    }
    if(this.currentControlExhibicion.tipoCE!='Alquileres' && !this.currentControlExhibicion.precio){
      this.show('Debe registrar el precio!!');
      return false;
    }
    if(this.currentControlExhibicion.tipoCE!='Competencia' && !this.currentControlExhibicion.estadoArticuloCE){
      this.show('Debe seleccionar el estado del artículo!!');
      return false;
    } 
    if(!this.currentControlExhibicion.comentario){
      this.show('Debe registrar un comentario !!');
      return false;
    } 
    return true;
  }
  existeArticulo(lineas, articulo, idLinea){
    console.log(lineas);
    if(idLinea)
      return false;
    for(let l of lineas){
      if(articulo.id === l.articulo.id){
        this.show('Ya está registrado este artículo en el listado anterior!!');
        return true;
      }
    }
    return false;
  }
  edit(linea){
    this.currentArticulo=linea;
    this.editando=true;
  }
  editCE(linea){
    this.setArticuloCE2(linea.tipoCE);
    this.currentControlExhibicion=linea;
    this.editandoCE=true;
  }
  setArticuloCE(e){
    const tipoArticuloCE=e.detail.value;
    this.setArticuloCE2(tipoArticuloCE);
  }
  setArticuloCE2(tipoArticuloCE){
    this.articulosCE=[];
    let catalogName;
    if(tipoArticuloCE=='Producto en Percha')
      catalogName='articulosVenta';
    if(tipoArticuloCE=='Alquileres')
      catalogName='espaciosContratados';
    if(tipoArticuloCE=='Competencia')
      catalogName='articulosCompetencia';
    if(catalogName){
      this.articulosCE=this.catalogService.getCatalogByName(catalogName);
    }
  }
  deseaBorrar(linea, ce){
    this.opcionesBorrar(linea,ce);
  }
  async opcionesBorrar(linea, ce) {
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
          if(!ce)
            this.borrar(linea);
          else
            this.borrarCE(linea);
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
  borrarCE(linea){
    const index = this.currentVisita.lineasCE.findIndex(l=>l.id==linea.id);
    this.currentVisita.lineasCE.splice(index,1);
  }
  guardar(){
    console.log(this.currentVisita);
    if(!this.visitaValida())
      return;
    if(!this.currentVisita.key)
      this.currentVisita.key = StringUtils.getUnicKey();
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
    const hayLineas=(this.currentVisita.lineas && this.currentVisita.lineas.length>0) || (this.currentVisita.lineasCE && this.currentVisita.lineasCE.length>0)
    if(this.currentVisita.tipoUnidad=='farmacia' && !this.currentVisita.personasVisita){
      this.show('Debe retistrar la(s) persona(s) que visitó!!');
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
    this.currentControlExhibicion={};
  }
  tomarFoto(){
    this.photoService.takePhoto();
  }
}
