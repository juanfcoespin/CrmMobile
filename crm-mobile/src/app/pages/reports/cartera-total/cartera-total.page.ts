import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarteraServices } from 'src/app/services/carteraServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';

@Component({
  selector: 'app-cartera-total',
  templateUrl: './cartera-total.page.html',
  styleUrls: ['./cartera-total.page.scss'],
})
export class CarteraTotalPage implements OnInit {
  cartera: any[]=[];
  carteraByAmount: any[]=[];
  carteraByPeriod: any[]=[];
  showByAmount:boolean=false;
  showByDiasVencido:boolean=false;
  clients: any;
  constructor(
      private catalogService: CatalogServices,
      private clientService: ClientServices,
      private route: Router
    ) {
    const carteraObj= catalogService.getCatalogObjByName('cartera');
    this.cartera=carteraObj.data;
    this.clients= this.catalogService.getCatalogObjByName('clients');
    //console.log(this.clients);
  }
  ngOnInit() {
    this.setCarteraByAmount();
  }
  setShowByAmount(){
    this.showByAmount=!this.showByAmount;
  }
  view(slidingItem, item){
    slidingItem.close();
    this.clientService.selectClient(item.client);
    this.route.navigateByUrl('tabs/cartera');
  }
  setShowByDiasVencido(){
    this.showByDiasVencido=!this.showByDiasVencido;
  }
  setCarteraByAmount(){
    this.carteraByAmount=[];
    if(this.clients){
      this.clients.data.forEach(client => {
        let carteraByClient=CarteraServices.getCarteraByClient(this.cartera,client.id);
        let item:any={};
        item.client=client;
        item.amount=CarteraServices.getTotalSaldoVencido(carteraByClient);
        if(item.amount>0)
          this.carteraByAmount.push(item);
      });
    }
    //sort by amount
    this.carteraByAmount=this.carteraByAmount.sort((a,b) => (a.amount<b.amount)?1:-1);
  }
  transform(value){
    return CarteraServices.transform(value);
  }
}
