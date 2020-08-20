import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pedido',
  templateUrl: './pedido.page.html',
  styleUrls: ['./pedido.page.scss'],
})
export class PedidoPage implements OnInit {

  products: any[]=[];
  productsResp: any[]=[];
  selectedProduct: any;
  constructor() { }

  ngOnInit() {
  }
  searchProduct(me){
    if(!this.products)
      return;
    let token = me.detail.value;
    this.productsResp=this.filter(token);
  }

  filter(token: string){
    this.selectedProduct=null;
    if(token.length===0)//if text of search is deleted
      return this.products;
    token=token.toLocaleLowerCase();
    return this.products.filter(product=>{
      return product.name.toLocaleLowerCase().includes(token)
    });
  }
  selectProduct(product){
    this.selectProduct=product;
    this.productsResp=[];
  }

}
