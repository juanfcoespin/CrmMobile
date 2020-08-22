import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { BasePage } from 'src/app/pages/basePage';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-product-info',
  templateUrl: './product-info.component.html',
  styleUrls: ['./product-info.component.scss'],
})
export class ProductInfoComponent extends BasePage implements OnInit  {

  @Input()
  product: any;

  @Input()
  client: any;
  
  @Output()orderItemChange = new EventEmitter();
  orderItem: any;

  priceObj: any;
  
  constructor(a: AlertController) {
    super(a); 
    this.orderItem={};
    
  }

  ngOnInit() {
    console.log(this.client);
    this.setPrice();
    this.orderItem.CodArticulo=this.product.id;
    this.orderItem.CantSolicitada=0;
    this.orderItem.CantBonificacion=0;
    if(this.priceObj)
      this.orderItem.price=this.priceObj.price;
  }
  setPrice(){
    if(this.product && this.product.prices)
      this.priceObj=this.product.prices.filter(p=>p.id==this.client.priceListId);
    else{
      this.show("El cliente no tiene asignado lista de precio para este producto");
    }
    console.log(this.priceObj);
  }
  add(){
    if(this.valid()){
      console.log(this.orderItem);
      this.orderItemChange.emit(this.orderItem);
    }
      
  }
  valid(){
    if(!this.orderItem.CantSolicitada || this.orderItem.CantSolicitada==0){
      this.show("La cantidad Solicitada es requerida !!",'Advertencia');
      return false;
    }
    return true;
  }

}

