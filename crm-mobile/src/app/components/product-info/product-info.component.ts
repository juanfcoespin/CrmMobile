import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { BasePage } from 'src/app/pages/basePage';
import { AlertController } from '@ionic/angular';
import { ClientServices } from 'src/app/services/clientServices';
import { OrderItem, eOrderItemAction } from 'src/app/msg/orderMsg';

@Component({
  selector: 'app-product-info',
  templateUrl: './product-info.component.html',
  styleUrls: ['./product-info.component.scss'],
})
export class ProductInfoComponent extends BasePage implements OnInit  {

  @Input()
  action: eOrderItemAction;

  @Output()
  onOrderItemAdded = new EventEmitter();

  @Output()
  onCancel = new EventEmitter();
  
  @Input()
  orderItem:OrderItem;

  @Input()
  product: any;
  
  priceObj: any;

  saveText:string;
  
  constructor(a: AlertController, public cs: ClientServices) {
    super(a); 
  }

  ngOnInit() {
    if(!this.product){
      this.show("El Producto no ha sido seleccionaldo");
      return;
    }
    this.setPrice();
    this.setButtonText();
  }
  setButtonText(){
    switch(this.action){
      case eOrderItemAction.Add:
        this.saveText="Agregar";
        break;
      case eOrderItemAction.Edit:
        this.saveText="Modificar";
        break;
    }
  }
  setPrice(){
    if(this.product && this.product.prices && this.cs.selectedClient){
      this.priceObj=this.product.prices.filter(p=>p.id==this.cs.selectedClient.priceListId).shift();
      if(!this.priceObj){
        this.setEmtyPriceObj();
        this.show("El cliente no tiene asignado lista de precio para este producto");
        this.onCancel.emit();
        return;
      }
      this.orderItem.price=this.priceObj.price;
        
    }else 
      this.show("No se ha asignado cliente para el pedido!!");
  }
  setEmtyPriceObj(){
    this.priceObj={};
    this.priceObj.price=0;
    this.priceObj.priceList='';
  }
  save(){
    if(this.valid()){
      this.orderItem.itemCssClass='';
      this.orderItem.subtotal=this.orderItem.price*this.orderItem.CantSolicitada;
      this.onOrderItemAdded.emit(this.orderItem);
      if(this.product.stock<this.orderItem.getCantBruta())
        this.orderItem.itemCssClass='outOfStock';
    }
  }
  valid(){
    if(!this.orderItem.CantSolicitada || this.orderItem.CantSolicitada==0){
      this.show("La cantidad Solicitada es requerida !!",'Advertencia');
      return false;
    }
    if(this.orderItem.CantBonificacion && this.orderItem.CantBonificacion>this.orderItem.CantSolicitada){
      this.show("La Cantidad de Bonificación no puede ser mayor a la Cantidad Solicitada !!",'Advertencia');
      return false;
    }
    return true;
  }
  cancel(){
    this.onCancel.emit();
  }

}

