import { Component, Input, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { OrderServices } from 'src/app/services/orderServices';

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

  constructor(public ac: AlertController, private orderService: OrderServices) { 
    super(ac);
    
  }
  setOrders(orders: any[]) {
    if(!orders)
        orders=[];
      this.orders=orders;  
  }

  ngOnInit() {
    console.log(this.orders);
    console.log(this.orders.length);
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
          this.orderService.prepareOrdersToSync(null,true);
        });
        this.orderService.prepareOrdersToSync(null,false);
        break;
      case 'toUpdate':
        this.ordersTitle='Pedidos por Actualizar';
        this.orderService.onOrdersToUpdateSetted().subscribe(orders=>{
          console.log('actualizar');
          this.setOrders(orders);
        });
        
        break;
    }
  }
  syncOrders(){
    this.orderService.syncOrders();
  }

}
