import { Component, OnInit } from '@angular/core';
import { eCacheOrderType, Order } from 'src/app/msg/orderMsg';
import { ClientServices } from 'src/app/services/clientServices';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-order-report',
  templateUrl: './order-report.page.html',
  styleUrls: ['./order-report.page.scss'],
})
export class OrderReportPage implements OnInit {
  orders: any[]=[];
  constructor(private clientService: ClientServices, 
              private storageService: StorageServices,
              private orderService: OrderServices) {
    this.clientService.onSelectMenuItem().subscribe(pageTitle=>{
      if(pageTitle=='Buscar Pedido'){
        this.loadSyncOrdersByClient();
      }
    })
  }
  ngOnInit() {
    this.loadSyncOrdersByClient();
  }
  loadSyncOrdersByClient(){
    this.orders=[];
    let call=this.storageService.onValueArrived().subscribe(orders=>{
      call.unsubscribe();
      this.orders=orders;
    });
  this.storageService.prepareGetObject("syncOrders");
  }
  viewOrder(slidingItem, order){
    this.orderService.showSelectedOrderOnOrderPage(slidingItem,order,'orderToView', eCacheOrderType.View);
    
  }
}
