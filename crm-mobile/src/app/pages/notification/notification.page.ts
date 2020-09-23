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
  init: boolean=false;
  constructor(private orderService:OrderServices) {
    this.init=true;
    this.setCacheOrders();
  }
  ngOnInit() {
    
  }
  setCacheOrders(){
    this.orderService.onOrdersToSyncSetted().subscribe(ordersToSync=>{
      if(!ordersToSync)
        ordersToSync=[];
      this.ordersToSync=ordersToSync;
      if(this.init){
        this.orderService.prepareCacheOrders(null,true);//get orders to update
        this.init=false;
      }
    });
    
    this.orderService.onOrdersToUpdateSetted().subscribe(ordersToUpdate=>{
      if(!ordersToUpdate)
        ordersToUpdate=[];
      this.ordersToUpdate=ordersToUpdate;
    });  
    this.orderService.prepareCacheOrders(null,false);//get orders to sync
  }
  
}
