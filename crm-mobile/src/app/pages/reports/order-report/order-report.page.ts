import { ThrowStmt } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { eCacheOrderType, Order } from 'src/app/msg/orderMsg';
import { eActionPages } from 'src/app/msg/pageMsg';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';
import { TabServices } from 'src/app/services/tabServices';

@Component({
  selector: 'app-order-report',
  templateUrl: './order-report.page.html',
  styleUrls: ['./order-report.page.scss'],
})
export class OrderReportPage implements OnInit {
  clientOrders: any[]=[];
  orders: any[]=[];
  constructor(private clientService: ClientServices, 
              private orderService: OrderServices,
              public catalogServices: CatalogServices,
              private tabService: TabServices) {
    
  }
  ngOnInit() {
    this.orders=this.catalogServices.getCatalogByName('syncOrders');
  }
  viewOrder(slidingItem, order){
    this.orderService.showSelectedOrderOnOrderPage(slidingItem,order,'orderToView', eCacheOrderType.View);
    this.tabService.setCurrentPage(eActionPages.editSyncOrder);
  }
  onClientSelected(client){
    this.loadOrdersByClient(client);
  }
  loadOrdersByClient(client){
    if(client && this.orders){
      this.clientOrders=this.orders.filter(o=> o.CodCliente==client.id);
    }
  }
}
