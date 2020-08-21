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
  
  @Output()orderItemChange = new EventEmitter();
  orderItem: any;


  
  constructor(a: AlertController) {
    super(a); 
    this.orderItem={};
  }

  ngOnInit() {
    this.orderItem.CodArticulo=this.product.id;
    this.orderItem.CantSolicitada=0;
    this.orderItem.CantBonificacion=0;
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
    if(!this.orderItem.price){
      this.show("Debe seleccionar un precio !!", 'Advertencia');
      return false;
    }
    return true;
  }

}
