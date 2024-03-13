import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { MedicoServices } from 'src/app/services/medicoServices';
import { VisitaServices } from 'src/app/services/visitaServices';
import { BasePage } from '../../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-visita',
  templateUrl: './visita.page.html',
  styleUrls: ['./visita.page.scss'],
})
export class VisitaPage extends BasePage implements OnInit {

  trayendoUnidades:boolean;
  unidades:any;
  constructor(
    ac: AlertController, 
    public actionSheetController: ActionSheetController,
    public visitaService: VisitaServices) {
    super(ac);
  }

  ngOnInit() {
  }
  getUnidadesPorVisitar(){
    this.unidades=null;
    this.trayendoUnidades=true;
    this.visitaService.getUnidadesPorVisitar().subscribe(resp=>{
      this.trayendoUnidades=false;
      if(resp && resp.error){
        console.log(resp.error);
        this.show(resp.error);
      }
      else{
        this.unidades=resp;
        console.log(resp);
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
    this.showMenuVisita(ruta);
  }
  abrirMaps(ruta){
    const urlMapa='https://www.google.com/maps?q='+ruta.latitud+','+ruta.longitud;
    window.open(urlMapa, '_blank');      
  }
  registrarVisita(ruta){
    console.log('registrar visita!!');
    console.log(ruta);
  }
  async showMenuVisita(ruta){
    const actionSheet = await this.actionSheetController.create({
      header: 'Menu  Visita',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Abrir Maps',
        handler: () => {
          this.abrirMaps(ruta);
        }
      }, {
        text: 'Registrar Visita',
        handler: () => {
          this.registrarVisita(ruta);
        }
      }]
    });
    await actionSheet.present();
  }
}
