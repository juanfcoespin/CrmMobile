import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { BasePage } from 'src/app/pages/basePage';
import { AlertController } from '@ionic/angular';
import { ClientServices } from 'src/app/services/clientServices';

import { CatalogServices } from 'src/app/services/catalogServices';
import { ArrayUtils } from 'src/app/utils/arrayUtils';
import { OrderServices } from 'src/app/services/orderServices';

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
  porcentajeDescFin: number;
  products: any[]=[];
  productsResp: any[]=[];
  showList:boolean=false;
  private _editing:boolean=false;

  

  @Input()
  get editing(){
    return this._editing;
  }

  @Output() editingChange= new EventEmitter();
  set editing(me){
    this._editing=me;
    this.editingChange.emit(this._editing);
  }

  constructor(a: AlertController, public cs: ClientServices, 
      catalogService: CatalogServices, orderService: OrderServices) {
    super(a); 
    this.products=catalogService.getCatalogByName('products');
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='products'){
        this.products=catalogService.getCatalogByName('products');
      }
    });
    this.showList=true;
    orderService.onSendOrderToEdit().subscribe(me=>{
      this.showList=false;
    })
  }
  ngOnInit() {
    if(!this.product){
      return;
    }
    this.setPrice();
  }
  searchProduct(me){
    this.showList=true;
    this.editing=true;
    if(!this.products)
      return;
    let token = me.detail.value;
    if(token && token!='')
      this.productsResp=this.filter(token);
    else
      this.productsResp=this.products;
    this.productsResp= this.productsResp.sort((a,b)=>{ //sort by product code
      if(a.id>b.id)
        return 1;
      return -1;
    });
  }
  filter(token){
    let ms=[];
    token = token.toLocaleLowerCase();
    const matrixToken = token.split(' ');
    this.products.forEach(product=>{
      var productName=product.name.toLocaleLowerCase();
      productName=productName.replace('-','');
      productName=productName.replace('+','');
      if (ArrayUtils.contieneTokens(productName, matrixToken)) {
        ms.push(product);
      }
    });
    return ms;
  }
  showResult(){
    if(!this.productsResp || this.productsResp.length == 0)
        this.productsResp = this.products; 
    if(!this.showList){
      this.showList=true;
    }
      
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
    this.editing=false;
  }
  
  setPrice(){
    if(this.product && this.product.prices && this.cs.selectedClient){
      this.priceObj=this.product.prices.filter(p=>p.id==this.cs.selectedClient.priceListId).shift();
      if(!this.priceObj){
        this.porcentajeDescFin=0;
        this.setEmtyPriceObj();
        this.show("El cliente no tiene asignado lista de precio para este producto");
        return;
      }else{
        this.porcentajeDescFin=this.cs.selectedClient.porcentajeDescuentoFinanciero;
        console.log(this.priceObj.price);
        if(this.porcentajeDescFin){
          const descuentoFinanciero=this.priceObj.price*(this.porcentajeDescFin/100);
          this.priceObj.price=this.priceObj.price-descuentoFinanciero;
          console.log(this.priceObj.price);
        }
          
      }
    }
  }
  setEmtyPriceObj(){
    this.priceObj={};
    this.priceObj.price=0;
    this.priceObj.priceList='';
  }
}

