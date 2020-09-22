import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { BasePage } from 'src/app/pages/basePage';
import { AlertController } from '@ionic/angular';
import { ClientServices } from 'src/app/services/clientServices';

import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-product-info',
  templateUrl: './product-info.component.html',
  styleUrls: ['./product-info.component.scss'],
})
export class ProductInfoComponent extends BasePage implements OnInit  {
  @Output()
  onProductSelected = new EventEmitter<any>();
  
  @Input()
  clearSelectedProduct:boolean=false;

  @Input()
  product: any;
  
  priceObj: any;
  products: any[]=[];
  productsResp: any[]=[];
  showList:boolean=false;

  constructor(a: AlertController, public cs: ClientServices, catalogService: CatalogServices) {
    super(a); 
    this.products=catalogService.getCatalogByName('products');
  }

  ngOnInit() {
    if(!this.product){
      return;
    }
    this.setPrice();
  }
  searchProduct(me){
    this.showList=true;
    if(!this.products)
      return;
    let token = me.detail.value;
    this.productsResp=this.filter(token);
  }
  filter(token: string){    
    if(token.length===0)//if text of search is deleted
      return this.products;
    token=token.toLocaleLowerCase();
    let ms=this.products.filter(product=>{
      return product.name.toLocaleLowerCase().includes(token)
    });
    return ms.sort((a,b)=>{ //sort by name
      if(a.id>b.id)
        return 1;
      return -1;
    });
  }
  selectProduct(product){
    this.showList=false;
    this.product=product;
    this.setPrice();
    if(product && this.priceObj){
      this.product.price=this.priceObj.price;
      this.product.priceList=this.priceObj.priceList;
    }
    this.onProductSelected.emit(product);
  }
  
  setPrice(){
    if(this.product && this.product.prices && this.cs.selectedClient){
      this.priceObj=this.product.prices.filter(p=>p.id==this.cs.selectedClient.priceListId).shift();
      if(!this.priceObj){
        this.setEmtyPriceObj();
        this.show("El cliente no tiene asignado lista de precio para este producto");
        return;
      }
    }
  }
  setEmtyPriceObj(){
    this.priceObj={};
    this.priceObj.price=0;
    this.priceObj.priceList='';
  }
}

