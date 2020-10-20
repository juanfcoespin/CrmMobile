import { Component, OnInit } from '@angular/core';
import { CarteraServices } from 'src/app/services/carteraServices';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-cartera-total',
  templateUrl: './cartera-total.page.html',
  styleUrls: ['./cartera-total.page.scss'],
})
export class CarteraTotalPage implements OnInit {
  cartera: any[]=[];
  carteraByAmount: any[]=[];
  carteraByPeriod: any[]=[];
  clients: any;
  constructor(private catalogService: CatalogServices) {
    const carteraObj= catalogService.getCatalogObjByName('cartera');
    this.cartera=carteraObj.data;
    this.clients= this.catalogService.getCatalogObjByName('clients');
    //console.log(this.clients);
  }
  ngOnInit() {
    this.setCarteraByAmount();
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
    console.log(this.carteraByAmount);
  }
  transform(value){
    return CarteraServices.transform(value);
  }
}
