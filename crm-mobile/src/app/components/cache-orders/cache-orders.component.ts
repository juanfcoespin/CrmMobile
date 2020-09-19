import { Component, Input, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { OrderServices } from 'src/app/services/orderServices';
import { ActionSheetController } from '@ionic/angular';
import { StorageServices } from 'src/app/services/storageService';
import { Router } from '@angular/router';
import { ClientServices } from 'src/app/services/clientServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { NotificationServices } from 'src/app/services/notificationServices';

@Component({
  selector: 'app-cache-orders',
  templateUrl: './cache-orders.component.html',
  styleUrls: ['./cache-orders.component.scss'],
})
export class CacheOrdersComponent extends BasePage implements OnInit {
  busy:boolean=false;
  orders: any[]=[];
  
  @Input()
  ordersType: string; //toSync or toUpdate

  ordersTitle: string;
  deleteOrderPressed:boolean=false;

  constructor(public ac: AlertController, 
              public actionSheetController: ActionSheetController,
              private orderService: OrderServices, 
              private storageService: StorageServices,
              private clientService: ClientServices,
              private catalogService: CatalogServices,
              private notificationService: NotificationServices,
              private route: Router) { 
    super(ac);
    
  }
  setOrders(orders: any[]) {
    if(!orders)
        orders=[];
      this.orders=orders;  
  }

  ngOnInit() {
    this.setOrdersParamsByType();
  }
  
  setOrdersParamsByType() {
    switch(this.ordersType){
      case 'toSync':
        this.ordersTitle='Pedidos por Sincronizar';
        this.orderService.onShowMessage().subscribe(msg=>this.show(msg));//only show when orders are sync
        this.orderService.onBusy().subscribe(busy=>this.busy=busy);
        this.orderService.onOrdersToSyncSetted().subscribe(orders=>{
          this.setOrders(orders);
          this.orderService.prepareCacheOrders(null,true);
        });
        this.orderService.prepareCacheOrders(null,false);
        break;
      case 'toUpdate':
        this.ordersTitle='Pedidos por Actualizar';
        this.orderService.onOrdersToUpdateSetted().subscribe(orders=>{
          this.setOrders(orders);
        });
        break;
    }
  }
  syncOrders(){
    this.orderService.syncOrders();
  }
  editOrder(slidingItem, order){
    if(!this.deleteOrderPressed){ //for extrange razon when press delete edit is invoked
      slidingItem.close();
      this.clientService.selectedClient=this.getClientFromOrder(order);
      let call=this.storageService.onObjSetted().subscribe(()=>{
        //console.log('order setted');
        call.unsubscribe();
        this.route.navigateByUrl('tabs/order');
        this.notificationService.notifyEditOrder();
      });
      this.storageService.setObject('orderToEdit',order);
    }
    this.deleteOrderPressed=false;
  }
  getClientFromOrder(order: any): any {
    let clients=this.catalogService.getCatalogByName('clients');
    let ms=clients.filter(c=>c.id==order.CodCliente).shift();
    return ms;
  }
  deleteOrder(slidingItem, order){
    
    this.deleteOrderPressed=true;
    this.presentActionSheet(slidingItem, order);
  }
  async presentActionSheet(slidingItem, order) {
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar esta orden?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          slidingItem.close();
          console.log('delete');
          this.orderService.removeOrderFromCache(order,true);
          this.notificationService.pushNotification(-1);
        }
      }, {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {
          slidingItem.close();
        }
      }]
    });
    await actionSheet.present();
  }


}
