import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';
import { Router } from '@angular/router';
import { VisitaServices } from 'src/app/services/visitaServices';
import { UserServices } from 'src/app/services/userServices';
import { PedidoServices } from 'src/app/services/pedidoServices';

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
  
  constructor(ac:AlertController, private catalogService:CatalogServices, ns: NetworkServices,
     private router: Router, private us:UserServices) {
    super(ac);
    this.ciclos=this.catalogService.getCatalogByName('ciclos');
    ns.onNetworkChange().subscribe(online=>this.online=online);
  }

  ngOnInit() {}

  generarReporte(){
    if(!this.valid())
      return;
    if(this.reporteEscogido=='productos')
      this.router.navigateByUrl('tabs/rptProductos');
    if(this.reporteEscogido=='visitas'){
      VisitaServices.filtroReporte={
        email: this.us.currentUser.correo,
        ciclo: this.filtro.cicloSeleccionado.name,
        idCiclo: this.filtro.cicloSeleccionado.id,
        fechaDesde: this.filtro.fechaDesde,
        fechaHasta: this.filtro.fechaHasta
      };
      this.router.navigateByUrl('tabs/rptVisitas');
    }
    if(this.reporteEscogido=='pedidos'){
      PedidoServices.filtroReporte={
        email: this.us.currentUser.correo,
        fechaDesde: this.filtro.fechaDesde,
        fechaHasta: this.filtro.fechaHasta
      };
      this.router.navigateByUrl('tabs/rptPedidos');
    }  
  }
  valid(){
    if(!this.reporteEscogido){
      this.show("Debe seleccionar el tipo de reporte a generarse!!");
      return false;
    }
    if(this.reporteEscogido=='visitas' && !this.filtro.cicloSeleccionado){
      this.show("Debe seleccionar el ciclo del reporte!!");
      return false;
    }
    if(this.reporteEscogido!='productos' && !this.filtro.fechaDesde){
      this.show("Debe seleccionar la fecha desde!!");
      return false;
    }
    if(this.reporteEscogido!='productos' && !this.filtro.fechaHasta){
      this.show("Debe seleccionar la fecha Hasta!!");
      return false;
    }
    if(this.reporteEscogido!='productos' && this.filtro.fechaDesde > this.filtro.fechaHasta){
      this.show("La fecha desde debe ser menor que la fecha hasta!!");
      return false;
    }
    if(this.reporteEscogido!='productos' && !this.online){
      this.show("Debe estar conectado a internet para generar los reportes!!");
      return false;
    }
    return true;
  }

}
