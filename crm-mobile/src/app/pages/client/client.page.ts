import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { HeaderServices } from 'src/app/services/headerServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';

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
    let token = me.detail.value;
    this.clientsResp=this.filter(token);
  }

  filter(token: string){
    this.cs.selectedClient=null;
    if(token.length===0)//if text of search is deleted
      return this.clients;
    token=token.toLocaleLowerCase();
    this.showMenu=false;
    let ms=[];
    let pushed=false;

    this.clients.forEach(client=>{
      if(client.name.toLocaleLowerCase().includes(token)){
        ms.push(client);
        pushed=true;
      }
        
      if(!pushed && client.comercialName.toLocaleLowerCase().includes(token)){
        ms.push(client);
        pushed=true;
      }
        
      if(!pushed && client.directions){
        client.directions.forEach(direction=>{
          if(direction.city.toLocaleLowerCase().includes(token))
            ms.push(client);
        })
      }
      pushed=false;
    });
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
