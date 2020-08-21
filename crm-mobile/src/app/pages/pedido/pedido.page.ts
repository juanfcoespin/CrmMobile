import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { ProductServices } from 'src/app/services/productServices';
import { BasePage } from '../basePage';

@Component({
  selector: 'app-pedido',
  templateUrl: './pedido.page.html',
  styleUrls: ['./pedido.page.scss'],
})
export class PedidoPage extends BasePage implements OnInit {

  products: any[]=[];
  productsResp: any[]=[];
  selectedProduct: any;
  catalogLoaded: boolean;
  constructor(public a: AlertController, private ps: ProductServices) { 
    super(a);
  }

  ngOnInit() {
    this.ps.onCatalogArrived().subscribe(clients=>{
      this.products=clients;
      this.catalogLoaded=true;
    });
    this.ps.onImposibleObtainCatalog().subscribe(()=>{
      this.catalogLoaded=true;
      this.show("Es imposible obtener clientes al menos una vez tiene que estar conectado a internet","Problema de Sincronización","Catálogo de clientes");
    });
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
    this.selectedProduct=product;
    this.productsResp=[];
  }

}
