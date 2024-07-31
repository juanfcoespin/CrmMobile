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
  selectedClient:any;
  clients: any[]=[];
  constructor(private clientService: ClientServices, 
              private orderService: OrderServices,
              public catalogServices: CatalogServices,
              private tabService: TabServices) {
    catalogServices.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='syncOrders'){
        this.viewOrders();
      }
    });
    this.clients=this.catalogServices.getCatalogByName('clients');
  }
  ngOnInit() {
    this.viewOrders();
  }
  viewOrders(){
    this.orders=this.catalogServices.getCatalogByName('syncOrders');
    if(this.selectedClient)
          this.loadOrdersByClient(this.selectedClient)
  }
  viewOrder(slidingItem, order){
    this.orderService.showSelectedOrderOnOrderPage(slidingItem,order,'orderToView', eCacheOrderType.View);
  }
  onClientSelected(client){
    console.log(client);
    this.selectedClient=client;
    this.loadOrdersByClient(client);
  }
  loadOrdersByClient(client){
    if(client && this.orders){
      this.clientOrders=this.orders.filter(o=> o.CodCliente==client.id);
    }
  }
}
