import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { ProductServices } from 'src/app/services/productServices';
import { BasePage } from '../basePage';
import { ClientServices } from 'src/app/services/clientServices';
import { Order, eOrderItemAction, OrderItem } from 'src/app/msg/orderMsg';
import { StringUtils } from 'src/app/utils/stringUtils';
import { OrderServices } from 'src/app/services/orderServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { NotificationServices } from 'src/app/services/notificationServices';

@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
})
export class OrderPage extends BasePage implements OnInit {

  products: any[]=[];
  productsResp: any[]=[];
  selectedProduct: any;
  selectedOrderItem: any;
  busy: boolean;
  order: Order;
  orderAction: eOrderItemAction;
  editing: boolean;
  

  constructor(public a: AlertController, private ps: ProductServices, 
              public cs: ClientServices, private orderService: OrderServices,
              private notificationService: NotificationServices) { 
    super(a);
    this.ps.onCatalogArrived().subscribe(products=>{
      this.products=products;
      this.busy=false;
    });
    this.ps.prepareToGetCatalog();
  }

  ngOnInit() {
    this.busy=true; //catalog services is working
    this.initForm();
    //cuando dejan una orden a medias y se regresan al menu de cliente
    this.cs.onSelectedClient().subscribe(client=>this.initForm());
    
    this.ps.onImposibleObtainCatalog().subscribe(()=>{
      this.busy=false;
      this.show("Es imposible obtener clientes al menos una vez tiene que estar conectado a internet","Problema de Sincronización","Catálogo de clientes");
    });

  }
  searchProduct(me){
    if(!this.products)
      return;
    let token = me.detail.value;
    this.productsResp=this.filter(token);
  }
  valid(){
    if(!this.cs.selectedClient){
      this.show("No se ha seleccionado cliente para la orden");
      return false;
    }
    return true;
  }

  filter(token: string){
    this.selectedOrderItem=null;
    if(token.length===0)//if text of search is deleted
      return this.products;
    token=token.toLocaleLowerCase();
    return this.products.filter(product=>{
      return product.name.toLocaleLowerCase().includes(token)
    });
  }
  selectProduct(product){
    if(this.existProductOnLines(product)){
      this.show('Ya existe el producto '+product.name+' en la orden!!','Producto Duplicado');
    }else{
      this.selectedProduct=product;
      this.initOrderItem(product);
      this.orderAction=eOrderItemAction.Add;
    }
    this.productsResp=[];
    this.editing=true;
    
  }
  saveOrderItem(orderItem){
    switch(this.orderAction){
      case eOrderItemAction.Add:
        this.addOrderItem(orderItem);
        break;
      case eOrderItemAction.Edit:
          this.editOrderItem(orderItem);
          break;
    }
    this.orderAction=eOrderItemAction.None;
  }
  addOrderItem(orderItem){
    this.order.Lines.push(orderItem);
    this.backToOrder();
  }
  initOrderItem(product){
    this.selectedOrderItem=new OrderItem();
    this.selectedOrderItem.CodArticulo=product.id;
    this.selectedOrderItem.productName=product.name;
    this.selectedOrderItem.CantSolicitada=null;
    this.selectedOrderItem.CantBonificacion=null;
  }
  existProductOnLines(product){
    if(this.order.Lines.length==0)
      return false;
    let index=this.order.Lines.findIndex(o=>o.CodArticulo==product.id);
    return index>-1;
  }
  deleteOrderItem(orderItem){
    const indexToRemove=this.order.Lines.findIndex(o=>o.CodArticulo==orderItem.CodArticulo);
    this.order.Lines.splice(indexToRemove,1);
    this.calcTotalOrder();
  }
  prepareToEditOrderItem(orderItem, slidingItem){
    slidingItem.close();
    this.editing=true;
    this.selectedProduct=this.products.filter(p=>p.id==orderItem.CodArticulo).shift();
    this.selectedOrderItem=orderItem;
    this.orderAction=eOrderItemAction.Edit;
    this.order.total-=orderItem.subtotal;

  }
  editOrderItem(orderItem){
    this.backToOrder();
  }
  sendOrder(){
    if(this.valid()){
      this.order.CodCliente=this.cs.selectedClient.id;
      this.order.orderDate=StringUtils.getCurrentDate();
      this.orderService.saveOrderOnCache(this.order);
      this.notificationService.pushNotification(1);
      this.show("Pedido Guardado Correctamente")
      console.log(this.order)
      this.initForm();  
    }
  }
  initForm(){
    this.order=new Order();
    this.editing=false;
  }
  backToOrder(){
    this.selectedOrderItem=null;
    this.editing=false;
    this.calcTotalOrder();
  }
  calcTotalOrder(){
    this.order.total=0;
    this.order.Lines.forEach(line=>{
      this.order.total+=line.subtotal;
    });
  }
}
