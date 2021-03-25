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

  ngOnInit() {
    if(this.cs.selectedClient)
      this.setSelectedClientView();
  }
  setSelectedClientView() {
    this.showClientInfo=true;
    this.clientsResp=[];
    this.showMenu=false;
    this.viewVisit=true;
  }
  showResult(){
    if(!this.clientsResp || this.clientsResp.length == 0)
        this.clientsResp = this.clients; 
  }
  searchClient(me){
    if(!this.clients)
      return;
    this.viewVisit=false;
    this.cs.selectedClient=null;
    this.showMenu=false;
    let token = me.detail.value;
    if(token && token!='')
      this.clientsResp=this.filter(token);
    else
      this.clientsResp=this.clients;
    this.clientsResp= this.clientsResp.sort((a,b)=>{ //sort by name
      if(a.name>b.name)
        return 1;
      return -1;
    });
  }
  filter(token){
    let ms=[];
    token = token.toLocaleLowerCase();
    
    const matrixToken = token.split(' ');
    for (let client of this.clients) {
      let strInToSearch=client.name;
      if(client.comercialName)
        strInToSearch+=' '+client.comercialName;
      if(client.directions){
        client.directions.forEach(direction=>{
          strInToSearch+=' '+direction.city;
        })
      }
      strInToSearch=strInToSearch.toLocaleLowerCase();
      if (ArrayUtils.contieneTokens(strInToSearch, matrixToken)) {
        ms.push(client);
      }
    }
    return  ms;
  }
  selectClient(client){
    this.clearClientValues();
    this.cs.selectedClient=client;
    this.cs.selectClient(client);
    this.setSelectedClientView();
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
  changeTitle(title){
    this.headerService.changeTitle.next(title);
    this.headerService.showBackToClient.next(true);
  }
  goTo(url, pageTitle){
    this.changeTitle(pageTitle);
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
