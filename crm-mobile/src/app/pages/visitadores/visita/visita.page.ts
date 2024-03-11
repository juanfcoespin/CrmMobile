import { Component, OnInit } from '@angular/core';
import { error } from 'console';
import { MedicoServices } from 'src/app/services/medicoServices';
import { VisitaServices } from 'src/app/services/visitaServices';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-visita',
  templateUrl: './visita.page.html',
  styleUrls: ['./visita.page.scss'],
})
export class VisitaPage extends BasePage implements OnInit {

  trayendoUnidades:boolean;
  unidades:any;
  constructor(ac: AlertController, public visitaService: VisitaServices) {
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

}
