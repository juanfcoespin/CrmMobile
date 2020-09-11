import { Component, OnInit } from '@angular/core';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';
import { HeaderServices } from 'src/app/services/headerServices';
import { NetworkServices } from 'src/app/services/networkServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { NotificationServices } from 'src/app/services/notificationServices';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage extends BasePage implements OnInit {
  busy:boolean=false;
  constructor(public ac: AlertController, private orderService: OrderServices) {
    super(ac);
    this.orderService.onShowMessage().subscribe(msg=>this.show(msg));
    this.orderService.onBusy().subscribe(busy=>this.busy=busy);
    this.orderService.onOrdersSync().subscribe(()=>this.clearOrders());
    
  }
  ngOnInit() {
    this.orderService.prepareOrdersToSync();
  }

  syncOrders(){
    this.orderService.syncOrders();
  }
  
  clearOrders(){
    this.orderService.orders=[];
  }
}
