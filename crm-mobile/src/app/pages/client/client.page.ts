import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { HeaderServices } from 'src/app/services/headerServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { ArrayUtils } from 'src/app/utils/arrayUtils';
import { Router } from '@angular/router';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-client',
  templateUrl: './client.page.html',
  styleUrls: ['./client.page.scss'],
})
export class ClientPage extends BasePage implements OnInit {
  clients: any[]=[];
  clientsResp: any[]=[];
  showMenu: boolean;
  viewVisit: boolean=false;
  slideOpts = {
    initialSlide: 0,
    speed: 400
  };
  showClientInfo: boolean=true;
  constructor(public ac: AlertController, 
              public cs: ClientServices,
              private orderService: OrderServices,
              catalogServices: CatalogServices, 
              private route: Router,
              public storageService: StorageServices,
              private headerService: HeaderServices) { 
    super(ac);
    var catalogClients=catalogServices.getCatalogByName('clients');
    this.clients=catalogClients;
    this.clientsResp=catalogClients;
    catalogServices.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='clients'){
        var catalogClients=catalogServices.getCatalogByName('clients');
        this.clients=catalogClients;
        this.clientsResp=catalogClients;
      }
    });
  }

  ngOnInit() {}
  
  onClientSelected(client){
    this.clearClientValues();
    this.showMenu=false;
    this.viewVisit=true;
  }
  clearClientValues(){
    this.clearCacheOrders('orderToView');
    this.clearCacheOrders('orderToEdit');
  }
  clearCacheOrders(orderObj){
    let call=this.storageService.onObjRemoved().subscribe(()=>{//to prevent to load a updated order after do save action
      call.unsubscribe();
    });
    this.storageService.removeObject(orderObj);
  }
  visit(){
    this.showMenu=true;
    this.viewVisit=false;
    this.showClientInfo=false;
  }
  goTo(url, pageTitle){
    if(pageTitle=='Pedido'){
      this.orderService.clearCurrentOrder();
    }
    this.route.navigateByUrl(url);
    this.cs.selectMenuItem(pageTitle);
  }
  underConstruction(){
    this.show('En construccion');
    this.route.navigateByUrl('tabs/client');
  }
}
