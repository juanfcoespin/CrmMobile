import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { HeaderServices } from 'src/app/services/headerServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { ArrayUtils } from 'src/app/utils/arrayUtils';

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
              catalogServices: CatalogServices, 
              private headerService: HeaderServices) { 
    super(ac);
    this.clients=catalogServices.getCatalogByName('clients');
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
    return ms.sort((a,b)=>{ //sort by name
      if(a.name>b.name)
        return 1;
      return -1;
    });
  }
  selectClient(client){
    this.cs.selectedClient=client;
    this.cs.selectClient.next(client);
    this.setSelectedClientView();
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
}
