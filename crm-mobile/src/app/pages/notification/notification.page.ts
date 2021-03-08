import { Component, OnInit } from '@angular/core';
import { NotificationServices } from 'src/app/services/notificationServices';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  orders:any[]=[];
  constructor(
      private orderService:OrderServices, 
      private storageService: StorageServices,
      private notificationService: NotificationServices) {
    this.setCacheOrders();
  }
  ngOnInit() {
  }
  
  setCacheOrders(){
    this.orderService.onOrdersSetted().subscribe(orders=>{
      if(!orders)
        orders=[];
      this.orders=orders;
    });
    this.orderService.prepareCacheOrders(null);//get orders
  }
  
}
