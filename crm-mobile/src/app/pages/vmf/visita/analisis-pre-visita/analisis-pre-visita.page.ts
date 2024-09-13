import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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
  constructor(private catalogService:CatalogServices, private headerService: HeaderServices, private ruter:Router) {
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
  verVisita(visita){
    const cacheVisita = this.mapVisita(visita);
    VisitaServices.cacheVisita=cacheVisita;
    console.log(visita);
    this.ruter.navigateByUrl('/tabs/registrarVisitaDetalle');
  }
  mapVisita(visita){
    var lineas=[];
    visita.lineas.forEach(l=>{
      lineas.push({
        articulo: {id: l.articulo_id, name: l.articulo},
        cantidad: l.cantidad
      });
    })
    return {
      esPrevisita: true,
      ciclo: visita.ciclo,
      fechaVisita: visita.fechaVisita,
      comentario: visita.comentario,
      idUnidad: visita.idUnidadVisita,
      tipoUnidad: visita.tipo,
      lineas: lineas,
      unidadVisita: visita.unidadVisita,
      personasVisita: visita.personasVisita
    };
  }
}
