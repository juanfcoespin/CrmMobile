import { Component, OnInit } from '@angular/core';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  busy:boolean;
  orders: any[];
  loadingText: string;
  constructor(private orderService: OrderServices) {
    this.orders=[];
    this.orderService.onOrdersToSyncArrived().subscribe(orders=>{
      this.busy=false;
      this.orders=orders;
      console.log(this.orders);
    });
  }
  ngOnInit() {
    this.loadingText="Cargando Pedidos...";
    this.orderService.prepareOrdersToSync();
    this.busy=true;
    this.orderService.prepareOrdersToSync();
  }

  sendToServer(orders){
    console.log(orders);
  }
}
