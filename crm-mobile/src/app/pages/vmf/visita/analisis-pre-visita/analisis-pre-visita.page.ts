import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { VisitaServices } from 'src/app/services/visitaServices';

@Component({
  selector: 'app-analisis-pre-visita',
  templateUrl: './analisis-pre-visita.page.html',
  styleUrls: ['./analisis-pre-visita.page.scss'],
})
export class AnalisisPreVisitaPage implements OnInit {
  public visitasAnteriores:any[]=[];
  public currentRuta:any={};
  constructor(private catalogService:CatalogServices, private headerService: HeaderServices) {
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/analisisPreVisita'){
        this.currentRuta=VisitaServices.currentRuta;
        this.setVisitasAnteriores();
      }
    }); 
  }

  ngOnInit() {}
  setVisitasAnteriores(){
    if(this.currentRuta){
      const visitas=this.catalogService.getCatalogByName('visitasCicloAnterior');
      this.visitasAnteriores=visitas.filter(v=>v.idUnidadVisita==this.currentRuta.idUnidadVisita && v.tipo==this.currentRuta.tipo)
    }
  }
  verVisita(v){
    console.log(v);
  }
}
