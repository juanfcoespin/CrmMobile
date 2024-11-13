import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { HeaderServices } from 'src/app/services/headerServices';
import { VisitaServices } from 'src/app/services/visitaServices';

@Component({
  selector: 'app-rpt-visitas',
  templateUrl: './rpt-visitas.page.html',
  styleUrls: ['./rpt-visitas.page.scss'],
})
export class RptVisitasPage extends BasePage implements OnInit {
  visitas:any[];
  procesando:boolean;
  filtroAplicado:any={};
  mostrarFiltro:boolean;
  
  constructor(ac:AlertController, visitaService:VisitaServices, private headerService:HeaderServices) {
    super(ac);
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/rptVisitas'){
        if(VisitaServices.filtroReporte){
          this.filtroAplicado=VisitaServices.filtroReporte;
          this.procesando=true;
          visitaService.getVisitas(VisitaServices.filtroReporte).subscribe(me=>{
            console.log(me);
            this.procesando=false;
            this.mostrarFiltro=true;
            if(me.error){
              console.log(me.error);
              this.show(me.error);
            }
              
            else{
              VisitaServices.filtroReporte=null;
              this.visitas=me;
            }
          });
        }
      }
    });
  }

  ngOnInit() {
  }

}
