import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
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
  viewVisit: boolean;
  catalogLoaded: boolean;
  slideOpts = {
    initialSlide: 0,
    speed: 400
  };
  constructor(public a: AlertController, public cs: ClientServices) { 
    super(a);
  }

  ngOnInit() {
    this.cs.onCatalogArrived().subscribe(clients=>{
      this.clients=clients;
      this.catalogLoaded=true;
    });
    this.cs.onImposibleObtainCatalog().subscribe(()=>{
      this.catalogLoaded=true;
      this.show("Es imposible obtener clientes al menos una vez tiene que estar conectado a internet","Problema de Sincronización","Catálogo de clientes");
    });
  }

  searchClient(me){
    if(!this.clients)
      return;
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
    this.clientsResp=[];
    this.showMenu=false;
    this.viewVisit=true;
  }
  visit(){
    this.showMenu=true;
    this.viewVisit=false;
  }
}
