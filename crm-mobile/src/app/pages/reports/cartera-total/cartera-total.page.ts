import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { eActionPages } from 'src/app/msg/pageMsg';
import { CarteraServices } from 'src/app/services/carteraServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { TabServices } from 'src/app/services/tabServices';

@Component({
  selector: 'app-cartera-total',
  templateUrl: './cartera-total.page.html',
  styleUrls: ['./cartera-total.page.scss'],
})
export class CarteraTotalPage implements OnInit {
  cartera: any[]=[];
  carteraByAmount: any[]=[];
  carteraByPeriods: any[]=[];
  showByAmount:boolean=false;
  clients: any;
  
  
  constructor(
      private catalogService: CatalogServices,
      private carteraService: CarteraServices
    ) {
    this.cartera=catalogService.getCatalogObjByName('cartera').data;
    this.clients= this.catalogService.getCatalogObjByName('clients');
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='cartera'){
        this.cartera=catalogService.getCatalogObjByName('cartera').data;
        this.loadCartera();
      }
    });
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='clients'){
        this.clients= this.catalogService.getCatalogObjByName('clients').data;
        this.loadCartera();
      }
    });
    this.loadCartera();
  }
  ngOnInit() {}
  loadCartera(){
    console.log("loadCartera()");
    this.carteraByAmount=[];
    this.carteraByPeriods=[];
    this.setCarteraByAmount();
    this.setCarteraByPeriod('>120 dias');
    this.setCarteraByPeriod('91-120 dias');
    this.setCarteraByPeriod('61-90 dias');
    this.setCarteraByPeriod('31-60 dias');
    this.setCarteraByPeriod('1-30 dias');
    this.setCarteraByPeriod('Corriente');
  }
  setCarteraByPeriod(period: string) {
    let carteraByPeriod:any[]=[];
    this.clients.data.forEach(client => {
      let carteraByPeriodAndClient=this.cartera.filter(c=>c.RangoDiasVencido==period && c.CodSocioNegocio==client.id);
      let totalByClient=0;
      carteraByPeriodAndClient.forEach(c=>{
        totalByClient+=c.SaldoVencido;
      });
      let item:any={};
      item.clientName=client.name;
      item.clientRuc=client.id;
      item.amount=totalByClient;
      if(item.amount>0)
        carteraByPeriod.push(item);
    });
    //sort by amount
    carteraByPeriod=carteraByPeriod.sort((a,b) => (a.amount<b.amount)?1:-1);
    let ms:any={};
    ms.title=period;
    ms.cartera=carteraByPeriod;
    ms.pageStart=0;
    this.carteraByPeriods.push(ms);
  }
  setCarteraByAmount(){
    console.log(this.cartera);
    this.carteraByAmount=[];
    if(this.clients){
      this.clients.data.forEach(client => {
        console.log(client);
        let carteraByClient=this.carteraService.getCarteraByClient(this.cartera,client.id);
        console.log(carteraByClient);
        let item:any={};
        item.clientName=client.name;
        item.clientRuc=client.id;

        item.amount=this.carteraService.getTotalSaldoVencido(this.carteraService.mapCartera(carteraByClient));
        if(item.amount>0)
          this.carteraByAmount.push(item);
      });
      console.log(this.carteraByAmount);
    }
    //sort by amount
    this.carteraByAmount=this.carteraByAmount.sort((a,b) => (a.amount<b.amount)?1:-1);
  }
}
