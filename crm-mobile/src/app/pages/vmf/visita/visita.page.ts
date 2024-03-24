import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { MedicoServices } from 'src/app/services/medicoServices';
import { VisitaServices } from 'src/app/services/visitaServices';
import { BasePage } from '../../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { RepresentanteServices } from 'src/app/services/representanteServices';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-visita',
  templateUrl: './visita.page.html',
  styleUrls: ['./visita.page.scss'],
})
export class VisitaPage extends BasePage implements OnInit {

  trayendoUnidades:boolean;
  porVisitar:any;
  currentVisita:any;
  
  constructor(
    
    ac: AlertController, 
    private route: Router,
    public representanteService: RepresentanteServices,
    public actionSheetController: ActionSheetController,
    public headerService: HeaderServices,
    public visitaService: VisitaServices) {
    super(ac);

    this.headerService.onPageChanged().subscribe(path=>{
      if(path==='/tabs/registrarVisitaDetalle'){ //cuando se navegue a la página de detalle
        this.representanteService.setCurrentVisita(this.currentVisita);
      }
    });
  }

  ngOnInit() {
  }
  getUnidadesPorVisitar(){
    this.porVisitar=null;
    this.trayendoUnidades=true;
    this.visitaService.getUnidadesPorVisitar().subscribe(resp=>{
      this.trayendoUnidades=false;
      if(resp && resp.error){
        console.log(resp.error);
        this.show(resp.error);
      }
      else{
        this.porVisitar=resp;
      }
    }, error=>{
      this.trayendoUnidades=false;
      if(error && error.message)
        this.show(error.message);
      else
        this.show('error al conectarse con el servidor!!');
    });
  }
  visitar(ruta){
    //this.registrarVisita(ruta);
    this.showMenuVisita(ruta);
  }
  async showMenuVisita(ruta){
    let menus=[{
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
    if(ruta.tipo=='farmacia'){
      menus.push({
        text: 'Hacer Pedido',
        handler: () => {
          this.hacerPedido(ruta);
        }
      });
    }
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
    console.log(ruta);
    console.log(ruta.tipo);
    this.currentVisita = {
      idRepresentante: RepresentanteServices.currentVisitador.id,
      idCiclo: this.porVisitar.cicloActual.id,
      //idRuta: ruta.idRuta, //no se manda porque no necesariamente se cumple la ruta con los ficheros planificados
      diaCicloActual: this.porVisitar.cicloActual.diaCicloActual,
      idUnidad: ruta.idUnidadVisita,
      unidadVisita: ruta.unidadVisita,
      tipoUnidad: ruta.tipo,
    };
    console.log(this.currentVisita);
    console.log(this.currentVisita.tipoUnidad);
    this.route.navigateByUrl('tabs/registrarVisitaDetalle'); //en la subscripcion de headerServices se inyecta el valor 
  }
  
  hacerPedido(ruta){
    console.log('hacer pedido');
  }
}
