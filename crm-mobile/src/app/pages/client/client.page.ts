import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { ClientServices } from 'src/app/services/clientServices';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-client',
  templateUrl: './client.page.html',
  styleUrls: ['./client.page.scss'],
})
export class ClientPage extends BasePage implements OnInit {
  clients: any[]=[];
  clientsResp: any[]=[];
  showMenu: boolean;
  viewVisit: boolean;
  busy: boolean = true;
  slideOpts = {
    initialSlide: 0,
    speed: 400
  };
  showClientInfo: boolean=true;
  constructor(public a: AlertController, public cs: ClientServices, private headerService: HeaderServices) { 
    super(a);
    this.cs.onCatalogArrived().subscribe(clients=>{
      this.clients=clients;
      this.busy=false;
    });
    this.cs.onImposibleObtainCatalog().subscribe(()=>{
      this.busy=false;
      this.show("Es imposible obtener clientes al menos una vez tiene que estar conectado a internet","Problema de Sincronización","Catálogo de clientes");
    });
    this.cs.prepareToGetCatalog();
  }

  ngOnInit() {}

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
    return this.clients.filter(client=>{
      this.showMenu=false;
      return client.name.toLocaleLowerCase().includes(token) || client.comercialName.toLocaleLowerCase().includes(token)
    });
  }
  selectClient(client){
    this.cs.selectedClient=client;
    this.cs.selectClient.next(client);
    this.showClientInfo=true;
    this.clientsResp=[];
    this.showMenu=false;
    this.viewVisit=true;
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
