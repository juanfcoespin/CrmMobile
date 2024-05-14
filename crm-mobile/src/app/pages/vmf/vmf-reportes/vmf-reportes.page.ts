import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';

@Component({
  selector: 'app-vmf-reportes',
  templateUrl: './vmf-reportes.page.html',
  styleUrls: ['./vmf-reportes.page.scss'],
})
export class VmfReportesPage extends BasePage implements OnInit {
  ciclos:any[];
  filtro:any={};
  online:boolean;
  reporteEscogido:string;
  constructor(ac:AlertController, private catalogService:CatalogServices, ns: NetworkServices) {
    super(ac);
    this.ciclos=this.catalogService.getCatalogByName('ciclos');
    ns.onNetworkChange().subscribe(online=>this.online=online);
  }

  ngOnInit() {
  }

  generarReporte(){
    if(!this.valid())
      return;
    console.log('generar');
  }
  valid(){
    console.log(this.filtro);
    if(!this.reporteEscogido){
      this.show("Debe seleccionar el tipo de reporte a generarse!!");
      return false;
    }
    if(!this.filtro.cicloSeleccionado && this.reporteEscogido!='pedidos'){
      this.show("Debe seleccionar el ciclo del reporte!!");
      return false;
    }
    if(!this.filtro.fechaDesde){
      this.show("Debe seleccionar la fecha desde!!");
      return false;
    }
    if(!this.filtro.fechaHasta){
      this.show("Debe seleccionar la fecha Hasta!!");
      return false;
    }
    if(this.filtro.fechaDesde > this.filtro.fechaHasta){
      this.show("La fecha desde debe ser menor que la fecha hasta!!");
      return false;
    }
    if(!this.online){
      this.show("Debe estar conectado a internet para generar los reportes!!");
      return false;
    }
    return true;
  }

}
