import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { MedicoServices } from 'src/app/services/medicoServices';
import { VisitaServices } from 'src/app/services/visitaServices';
import { BasePage } from '../../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { RepresentanteServices } from 'src/app/services/representanteServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { NotificationServices } from 'src/app/services/notificationServices';

@Component({
  selector: 'app-visita',
  templateUrl: './visita.page.html',
  styleUrls: ['./visita.page.scss'],
})
export class VisitaPage extends BasePage implements OnInit {

  porVisitar:any;
  currentVisita:any;
  rutasBuscador:any[]=[];
  rutaEncontrada:any;
  diaSeleccionado:any;
  numCiclo:string;
  
  constructor(
    ac: AlertController, 
    private route: Router,
    private notificacionService: NotificationServices,
    public representanteService: RepresentanteServices,
    public actionSheetController: ActionSheetController,
    public headerService: HeaderServices,
    private catalogService: CatalogServices,
    public visitaService: VisitaServices) {
    super(ac);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='visitasPendientes'){
        this.setVisitasPendientes();
      }
    });
    this.headerService.onPageChanged().subscribe(path=>{
      if(path==='/tabs/registrarVisitaDetalle'){ //cuando se navegue a la página de detalle
        this.representanteService.setCurrentVisita(this.currentVisita);
      }
    });
    this.notificacionService.onItemCacheSavedOnBdd().subscribe(cacheName=>{
      if(cacheName=='visitas'){
        console.log("Actualizó catalogo pendientes")
        this.catalogService.syncOneCatalog('visitasPendientes');
      }
    });
  }
  

  ngOnInit() {
    if(!RepresentanteServices.currentVisitador)
      this.representanteService.setcurrentVisitador();
    this.setVisitasPendientes();
    
  }
  onRutaBuscadaSelected(e){
    console.log(this.rutaEncontrada);
    this.diaSeleccionado=this.rutaEncontrada.dia;
  }
  setVisitasPendientes(){
    this.porVisitar = this.catalogService.getCatalogByName('visitasPendientes'); 
    if(this.porVisitar && this.porVisitar.cicloActual && this.porVisitar.cicloActual.name)
      this.numCiclo = this.porVisitar.cicloActual.name.toLowerCase().replace('ciclo','');
    this.setDataBuscador();
    this.diaSeleccionado=this.porVisitar.cicloActual.diaCicloActual;
  }
  setDataBuscador(){
    this.rutasBuscador=[];
    if(!this.porVisitar || !this.porVisitar.diasCiclo)
      return;
    this.porVisitar.diasCiclo.forEach(dc => {
      if(dc.rutas){
        dc.rutas.forEach(ruta=>{
          const index = this.rutasBuscador.findIndex(p=>p.unidadVisita==ruta.unidadVisita);
          if(index==-1){//si no lo encontró
            ruta.dia=dc.dia;   
            this.rutasBuscador.push(ruta);
          }
        });
      }
    });
    this.rutasBuscador.forEach(r=>r.name=r.unidadVisita);
  }
  visitar(ruta){
    //this.registrarVisita(ruta);
    this.showMenuVisita(ruta);
  }
  analisisPreVisita(ruta){
    VisitaServices.currentRuta=ruta;
    this.route.navigateByUrl('tabs/analisisPreVisita');
  }
  async showMenuVisita(ruta){
    let menus=[
    {
      text: 'Análisis Pre-Visita',
      handler: () => {
        this.analisisPreVisita(ruta);
      }
    },
    {
      text: 'Registrar Visita',
      handler: () => {
        this.registrarVisita(ruta);
      }
    },
    {
      text: 'Abrir Ubicación en Maps',
      handler: () => {
        this.abrirMaps(ruta);
      }
    }];
    let actionSheet = await this.actionSheetController.create({
      header: 'Menu  Visita',
      cssClass: 'my-custom-class',
      buttons: menus,
    });
    await actionSheet.present();
  }
  abrirMaps(ruta){
    const urlMapa='https://www.google.com/maps?q='+ruta.latitud+','+ruta.longitud;
    window.open(urlMapa, '_blank');      
  }
  registrarVisita(ruta){
    this.currentVisita = {
      idRepresentante: RepresentanteServices.currentVisitador.id,
      ciclo: this.porVisitar.cicloActual.name,
      idCiclo: this.porVisitar.cicloActual.id,
      idRuta: ruta.idRuta, //para poder eliminar la ruta de las pendientes por visitar
      idUnidadVisita: ruta.idUnidadVisita,
      diaCicloActual: this.porVisitar.cicloActual.diaCicloActual,
      idUnidad: ruta.idUnidadVisita,
      unidadVisita: ruta.unidadVisita,
      tipoUnidad: ruta.tipo,
      lineas: []
    };
    this.route.navigateByUrl('tabs/registrarVisitaDetalle'); //en la subscripcion de headerServices se inyecta el valor 
  }
  
  hacerPedido(ruta){
    console.log('hacer pedido');
  }
}
