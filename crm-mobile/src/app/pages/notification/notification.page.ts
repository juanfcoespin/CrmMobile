import { Component, OnInit } from '@angular/core';
import { OrderServices } from 'src/app/services/orderServices';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  ordersToSync:any[]=[];
  ordersToUpdate:any[]=[];
  constructor(private orderService:OrderServices) {
    
  }
  ngOnInit() {
    this.orderService.onOrdersToSyncSetted().subscribe(ordersToSync=>{
      if(ordersToSync)
        this.ordersToSync=ordersToSync;
      this.orderService.prepareCacheOrders(null,true);//get orders to update
    });
    
    this.orderService.onOrdersToUpdateSetted().subscribe(ordersToUpdate=>{
      if(ordersToUpdate)
        this.ordersToUpdate=ordersToUpdate;
    });  
    this.orderService.prepareCacheOrders(null,false);//get orders to sync
  }
  
  
}
