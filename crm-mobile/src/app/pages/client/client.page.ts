import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { Router } from '@angular/router';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';
import { CarteraServices } from 'src/app/services/carteraServices';
import { Browser } from 'protractor';
import { UserServices } from 'src/app/services/userServices';
import { LocationAccuracy } from '@awesome-cordova-plugins/location-accuracy/ngx';
import { HeaderServices } from 'src/app/services/headerServices';
import { SocioNegocioServices } from 'src/app/services/socioNegocioServices';



@Component({
  selector: 'app-client',
  templateUrl: './client.page.html',
  styleUrls: ['./client.page.scss'],
})
export class ClientPage extends BasePage implements OnInit {
  lat: any;
  lon: any;
  clients: any[]=[];
  showMenu: boolean;
  viewVisit: boolean=false;
  urlPlanPuntos:string ;
  slideOpts = {
    initialSlide: 0,
    speed: 400
  };
  showClientInfo: boolean;
  constructor(public ac: AlertController, 
              public cs: ClientServices,
              private orderService: OrderServices,
              private carteraService: CarteraServices,
              private catalogServices: CatalogServices, 
              private route: Router,
              public storageService: StorageServices,
              public userService: UserServices,
              public clientService: ClientServices,
              private locationAcc: LocationAccuracy,
              public socioNegocioService:SocioNegocioServices
              ) { 
    super(ac);
    this.loadClients();
    
    this.setUrlPlanPuntos();
    
    catalogServices.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='clients'){
        this.loadClients();
      }
    });
  }

  ngOnInit() {}
  loadClients(){
    this.clients=this.catalogServices.getCatalogByName('clients');
    // se incluye la metadata en el nombre
    this.clients.forEach(c=>{
      if(c.comercialName)
        c.name+=' ('+c.comercialName+')'
      if(c.directions){
        c.name += ' ['
        var i=0;
        c.directions.forEach(d=>{
          if(i>0)
            c.name+=', ';
          c.name += d.city
          i++;
        });
        c.name += ']'
      }
    });
  }
  setUrlPlanPuntos(){
    this.clientService.onSelectedClient().subscribe(c=>{
      //se asigna la url para el plan puntos
      this.urlPlanPuntos = 'http://app.jbp.com.ec/participantesPuntos?idVendedor=';
      //this.urlPlanPuntos = 'http://localhost:4200/participantesPuntos?idVendedor=';
      this.urlPlanPuntos+= this.userService.currentUser.IdVendor;
      this.urlPlanPuntos+="&rucCliente="+c.ruc;
    });
  }
  
  onClientSelected(client){
    console.log(client);
    this.clientService.selectedClient=client;
    this.showClientInfo=true;
    this.clearClientValues();
    this.showMenu=false;
    this.viewVisit=true;
    this.socioNegocioService.getVentasYPuntos(client.rucPrincipal).subscribe(me=>{
      this.ponerInfoPlanPuntos(me); 
    }, error=>{
      console.log(error);
      if(error && error.message)
        this.show(error.message);
    });
  }
  ponerInfoPlanPuntos(me){
    if(me){
      this.clientService.selectedClient.ventas=me.ventas;
      this.clientService.selectedClient.puntos=me.puntos;
      let cupoMes=0
      if(this.clientService.selectedClient.metaCompras && this.clientService.selectedClient.metaCompras>0)
        cupoMes=this.clientService.selectedClient.metaCompras/12
      this.clientService.selectedClient.paraCumplirMeta=cupoMes;
      if(me.ventas && this.clientService.selectedClient.metaCompras && cupoMes>0){
        this.clientService.selectedClient.paraCumplirMeta=(cupoMes)-me.ventas;
        if(this.clientService.selectedClient.paraCumplirMeta<0)
          this.clientService.selectedClient.paraCumplirMeta=0;
      }
    }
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
    this.sendLocation();
  }
  sendLocation(){
    //TO DO: traer posición geografica
    this.getCurrentPosition()  
  }
  getCurrentPosition() {
    /*const coordinates = await Geolocation.getCurrentPosition();
    if(coordinates && coordinates.coords){
      this.lat = coordinates.coords.latitude;
      this.lon = coordinates.coords.longitude;
    }
    console.log('Client GeoPosition', coordinates);*/
    console.log('por implementar registrar gps');
  }
  

  goTo(url, pageTitle){
    switch(pageTitle){
      case 'Pedido':
        this.orderService.clearCurrentOrder();
        break;
      case 'Cartera':
        this.carteraService.clickCartera();
        break;
    }
    this.route.navigateByUrl(url);
    this.cs.selectMenuItem(pageTitle);
  }
  underConstruction(){
    this.show('En construccion');
    this.route.navigateByUrl('tabs/client');
  }

}
