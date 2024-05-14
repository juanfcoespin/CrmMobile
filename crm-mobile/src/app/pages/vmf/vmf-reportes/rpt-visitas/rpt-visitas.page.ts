import { Component, OnInit } from '@angular/core';
import { HeaderServices } from 'src/app/services/headerServices';
import { VisitaServices } from 'src/app/services/visitaServices';

@Component({
  selector: 'app-rpt-visitas',
  templateUrl: './rpt-visitas.page.html',
  styleUrls: ['./rpt-visitas.page.scss'],
})
export class RptVisitasPage implements OnInit {
  visitas:any[];
  procesando:boolean;
  constructor(visitaService:VisitaServices, private headerService:HeaderServices) {
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/rptVisitas'){
        if(VisitaServices.filtroReporte){
          this.procesando=true;
          visitaService.getVisitas(VisitaServices.filtroReporte).subscribe(me=>{
            this.procesando=false;
            VisitaServices.filtroReporte=null;
            this.visitas=me;
            console.log(me);
          });
        }
      }
    });
  }

  ngOnInit() {
  }

}
