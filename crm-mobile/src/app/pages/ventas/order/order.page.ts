import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../../basePage';
import { ClientServices } from 'src/app/services/clientServices';
import { Order, eOrderItemAction, OrderItem, eCacheOrderType } from 'src/app/msg/orderMsg';
import { StringUtils } from 'src/app/utils/stringUtils';
import { OrderServices } from 'src/app/services/orderServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StorageServices } from 'src/app/services/storageService';
import { Router } from '@angular/router';
import { TabServices } from 'src/app/services/tabServices';
import { eActionPages } from 'src/app/msg/pageMsg';


@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
})
export class OrderPage extends BasePage implements OnInit {
  order: Order=new Order();
  orderAction: eOrderItemAction;
  editing: boolean=false;
  searchingProduct: boolean=false;
  editingCacheOrder: boolean=false;
  viewingOrder: boolean=false;
  viewProduct: boolean=true;
  
  orderItem: OrderItem=new OrderItem();
  saveText:string;
  selectedProduct:any;

  constructor(public a: AlertController, private catalogService: CatalogServices,
              public cs: ClientServices, private orderService: OrderServices,
              private notificationService: NotificationServices,
              private storageService: StorageServices,
              private route: Router,
              private hs: HeaderServices,
              private tabService: TabServices) { 
    super(a);
    console.log("pedido veterinaria");
    console.log("editing");
    this.orderService.onClearCurrentOrder().subscribe(()=>{
      this.order=new Order();
      this.editing=true;
      this.searchingProduct=true;
      this.editingCacheOrder=false;
      this.orderItem=new OrderItem();
    });
    this.orderService.onSendOrderToEdit().subscribe(me=>{
      this.setOrderFromCache(me.order, me.cacheType);
    })
    this.cs.onSelectMenuItem().subscribe(menuItemTitle=>{
      this.viewProduct=true;
    });
    this.hs.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/order'){
        console.log(this.editing);
        this.editing=false;
      }
    });
    this.cs.onSelectedClient().subscribe(me=>{
      console.log(me);
      console.log(this.selectedProduct);
      this.editing=false;
      this.selectedProduct=null;
    });
    this.initForm();
  }

  ngOnInit() {
    //cuando dejan una orden a medias y se regresan al menu de cliente
    this.cs.onSelectedClient().subscribe(client=>this.initForm());
  }
  initForm(){
    //to view order to edit
    let call=this.storageService.onValueArrived().subscribe(orderToEdit=>{
      call.unsubscribe();
      if(orderToEdit)
        this.setOrderFromCache(orderToEdit, eCacheOrderType.Edit);
      //to view syncroniced Order
      let call2=this.storageService.onValueArrived().subscribe(orderToView=>{
        call2.unsubscribe();
        if(orderToView)
          this.setOrderFromCache(orderToView, eCacheOrderType.View);
      });
      this.storageService.prepareGetObject('orderToView');
    });
    this.storageService.prepareGetObject('orderToEdit');
    
  }
  
  setOrderFromCache(cacheOrder, cacheOrderType: eCacheOrderType){
    this.viewProduct=true;
    this.editing=false;
    if(!cacheOrder){
      this.order=new Order();
      this.setCacheOrderState(cacheOrderType, false)
    }else{
      console.log('ojo!! esta accion oculta la barra de productos!!');
      //cuando la orden está en modo lectura no es viable
      //agregar mas productos
      if(cacheOrderType== eCacheOrderType.View)
        this.viewProduct=false;
      if(cacheOrderType==eCacheOrderType.Edit)
        this.viewingOrder=false;
      this.order=JSON.parse(JSON.stringify(cacheOrder));
      this.setCacheOrderState(cacheOrderType, true)
      this.editing=false;
      this.searchingProduct=false;
    }
    
  }
  
  setCacheOrderState(cacheOrderType: eCacheOrderType, state){
    switch(cacheOrderType){
      case eCacheOrderType.Edit:
        this.editingCacheOrder=state;
        break;
      case eCacheOrderType.View:
        this.viewingOrder=state;
        break;
    }
  }
  
  onProductSelected(product){
    //if(this.editing)
    //  return;
    if(this.existProductOnLines(product)){
      this.show('Ya esta registrado este producto, edítelo en su lugar!!');
      return;
    }
    this.initOrderItemBySelectedProduct(product);
    this.orderAction=eOrderItemAction.Add;
    this.setButtonText();
    this.editing=true;
  }
  initOrderItemBySelectedProduct(product){
    console.log(product);
    this.orderItem.CodArticulo=product.id;
    this.orderItem.productName=product.name;
    this.orderItem.price=product.price;
    this.orderItem.stock=product.stock;
    console.log(this.orderItem);
  }
  validOrderItem(){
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
  valid(){
    if(!this.cs.selectedClient){
      this.show("No se ha seleccionado cliente para la orden");
      return false;
    }
    return true;
  }
  async saveOrderLine(){
    console.log(this.orderItem);
    if(this.validOrderItem()){
      this.orderItem.itemCssClass='';
      this.orderItem.subtotal=this.orderItem.price*this.orderItem.CantSolicitada;
      
      if(this.orderItem.stock<this.getCantBruta())
        this.orderItem.itemCssClass='outOfStock';
      this.saveOrderItem();
      this.orderService.isEditing=true; //to prevent lost data of current order
      this.viewingOrder=false;
      await this.saveOrder(true); //to prevent accidentally exit order form from user
      this.editing=false;
    }
  }
  async saveOrder(invokedFromOrderLine=false){
    console.log('saveOrder');
    if(!this.order.key)
      this.order.setUniqueKey()
    await this.saveOrderOnCache(invokedFromOrderLine);
    if(!invokedFromOrderLine){
      this.show("Pedido Guardado Correctamente. Recuerde sincronizarlo para que se envíe a planta central!!");
      this.goToClientMenu();
    }
  }
  saveOrderItem(){
    switch(this.orderAction){
      case eOrderItemAction.Add:
        this.addOrderItem();
        break;
      case eOrderItemAction.Edit:
          this.editOrderItem();
          break;
    }
    this.orderAction=eOrderItemAction.None;
    this.backToOrder();
  }
  getCantBruta(){
    if(!this.orderItem.CantBonificacion)
      this.orderItem.CantBonificacion=0;
    return this.orderItem.CantSolicitada+this.orderItem.CantBonificacion;
  }
  setButtonText(){
    switch(this.orderAction){
      case eOrderItemAction.Add:
        this.saveText="Agregar";
        break;
      case eOrderItemAction.Edit:
        this.saveText="Modificar";
        break;
    }
  }
  addOrderItem(){
    this.orderItem.key=StringUtils.getUnicKey();
    this.order.Lines.push(this.orderItem);
    console.log(this.order);
  }
  editOrderItem(){
    const index=this.order.Lines.findIndex(o=>o.key==this.orderItem.key);
    this.order.Lines[index]= JSON.parse(JSON.stringify(this.orderItem));
  }
  existProductOnLines(product){
    if(this.order && this.order.Lines && this.order.Lines.length>0){
      for(let o of this.order.Lines){
        if(o.CodArticulo==product.id){
          return true;
        }
      }
    }
    return false;
  }
  deleteOrderItem(orderItem){
    const indexToRemove=this.order.Lines.findIndex(o=>o.key==orderItem.key);
    this.order.Lines.splice(indexToRemove,1);
    this.calcTotalOrder();
  }
  prepareToEditOrderItem(orderItem, slidingItem){
    this.editing=true;
    this.selectedProduct=this.getProductByOrderItem(orderItem);
    slidingItem.close();
    this.orderItem=JSON.parse(JSON.stringify(orderItem))  ;
    this.orderAction=eOrderItemAction.Edit;
    this.setButtonText();
  }
  getProductByOrderItem(orderItem){
    const products=this.catalogService.getCatalogByName('products');
    let ms= products.filter(p=>p.id==orderItem.CodArticulo).shift();
    return ms;
  }

  
  async saveOrderOnCache(invokedFromOrderLine){
    console.log('saveOrderOnCache');
    if(this.valid()){
      console.log('saveOrderOnCache valid');
      this.order.CodCliente=this.cs.selectedClient.id;
      this.order.client=this.cs.selectedClient.name;
      if(!this.order.orderDate)
        this.order.orderDate=StringUtils.getCurrentDate();//only to new orders
      await this.notificationService.saveItemOnCache(this.order,'orders');
      this.orderService.isEditing=false; //allow to change page without risk of lost order data
      if(this.editingCacheOrder){
        this.removeOrderToUpdateFromCache();
      }else{
        if(!invokedFromOrderLine)
          this.initForm();
      }
    }
  }
  removeOrderToUpdateFromCache(){
    let call=this.orderService.onRemoveOrderToUpdateFromCache().subscribe(()=>{
      call.unsubscribe();
      this.initForm();
    });
    this.orderService.removeOrderToUpdateFromCache();
  }
  goToClientMenu(){
    let call=this.orderService.onRemoveOrderToUpdateFromCache().subscribe(()=>{
      call.unsubscribe();
      this.initForm();
      this.route.navigateByUrl('tabs/client');
    });
    this.orderService.removeOrderToUpdateFromCache();
  }
  backToOrder(){
    this.editing=false;
    this.orderItem=new OrderItem();
    this.calcTotalOrder();
  }
  calcTotalOrder(){
    this.order.total=0;
    this.order.totalWithOutStock=0;
    this.order.totalWithStock=0;
    this.order.Lines.forEach(line=>{
      if(line.itemCssClass=='')//when has stock
        this.order.totalWithStock+=line.subtotal;
      else
        this.order.totalWithOutStock+=line.subtotal;
    });
    this.order.total=this.order.totalWithOutStock+ this.order.totalWithStock;
  }
}
