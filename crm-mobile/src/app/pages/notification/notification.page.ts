import { Component, OnInit } from '@angular/core';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {

  orders: any[];
  constructor(private orderService: OrderServices, public storage: StorageServices) { 
    this.orders=[];
    this.orderService.onOrdersArrived().subscribe(orders=>{
      this.orders=orders;
    });
  }

  ngOnInit() {}

  sendToServer(orders, slidingItem){
    slidingItem.close();
    console.log(orders);
  }
}
