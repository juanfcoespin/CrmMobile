import { Component, OnInit } from '@angular/core';
import { OrderServices } from 'src/app/services/orderServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage extends BasePage implements OnInit {
  busy:boolean=false;
  orders: any[]=[];
  constructor(public ac: AlertController, private orderService: OrderServices) {
    super(ac);
    this.orderService.onShowMessage().subscribe(msg=>this.show(msg));
    this.orderService.onBusy().subscribe(busy=>this.busy=busy);
    this.orderService.onOrdersSetted().subscribe(orders=>{
      if(!orders)
        orders=[];
      this.orders=orders;  
      console.log(this.orders);
      console.log(this.orders.length);
    });
  }
  ngOnInit() {
    console.log(this.orders);
    console.log(this.orders.length);
    this.orderService.prepareOrdersToSync();
  }
  syncOrders(){
    this.orderService.syncOrders();
  }
}
