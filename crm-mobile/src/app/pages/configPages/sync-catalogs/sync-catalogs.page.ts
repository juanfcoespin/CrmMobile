import { Component, OnInit } from '@angular/core';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { StorageServices } from 'src/app/services/storageService';
import { NetworkServices } from 'src/app/services/networkServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { CatalogServices } from 'src/app/services/catalogServices';
import { CatalogUtils } from 'src/app/utils/catalogUtils';
import { HttpClient } from '@angular/common/http';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-sync-catalogs',
  templateUrl: './sync-catalogs.page.html',
  styleUrls: ['./sync-catalogs.page.scss'],
})
export class SyncCatalogsPage extends BasePage implements OnInit {
  cacheCatalogsToProcess: any[]=[];
  online:boolean = false;
  catalogArray: any[]=[
    {name: "Cartera", catalogName: 'cartera', busy: false, date: ''},
    {name: "Clientes", catalogName: 'clients', busy: false, date: ''},
    {name: "Productos", catalogName: 'products', busy: false, date: ''}
  ];
  constructor(ac: AlertController,private storageService: StorageServices,
              networkService: NetworkServices, catalogUtils: CatalogUtils,
              private http: HttpClient) { 
    super(ac);
    networkService.onNetworkChange().subscribe(online=>{
      this.online=online;
    });
    catalogUtils.cacheCatalogArrived.subscribe(()=>{
      this.getCatalogsDate();
    });
    
  }
  ngOnInit() {
    setTimeout(()=> { //por alguna extraña razón, hay que esperar un rato para que funcione el storage
      this.getCatalogsDate();
    }, 500);
  }
  getCatalogsDate(){
    this.catalogArray.forEach(c=>{
      this.cacheCatalogsToProcess.push(c.catalogName);
    });
    this.setCatalogDate(this.cacheCatalogsToProcess[0]);
  }

  setCatalogDate(catalogName){
    let call=this.storageService.onValueArrived().subscribe(catalog=>{
      call.unsubscribe();
      this.catalogArray.forEach(c=>{
        if(c.catalogName==catalogName){
          c.date=(catalog)?catalog.date:'(Nunca sincronizado)';
        }
      });
      this.removeCacheItemToProcess(catalogName);
      if(this.cacheCatalogsToProcess && this.cacheCatalogsToProcess.length>0)
        this.setCatalogDate(this.cacheCatalogsToProcess[0]);
    });
    this.storageService.prepareGetObject(catalogName);
  }
  removeCacheItemToProcess(catalogName){
    let index=this.cacheCatalogsToProcess.indexOf(catalogName,0);
    if(index>-1){
      this.cacheCatalogsToProcess.splice(index,1);
    }
  }
  syncCatalog(catalogName){
    if(!this.online){
      this.show("Debe estar conectado a internet para sincronizar el catálogo");
      return;
    }
    this.setBusy(catalogName, true);
    const url=ConfigUtils.getUrlFromEndPointName(catalogName);
    let call=this.http.get<any>(url).subscribe(catalog=>{
      call.unsubscribe();
      let cacheItem={
        data: catalog,
        date: StringUtils.getCurrentDate()
      };
      this.storageService.setObject(catalogName, cacheItem);
      this.show('Catalogo sincronizado');
      this.getCatalogsDate();
      this.setBusy(catalogName, false);
    },error=>{
      this.show('Error de comunicacion, intente mas tarde!!','Error');
      this.setBusy(catalogName, false);
    });
    
  }
  setBusy(catalogName, busy){
    this.catalogArray.forEach(c=>{
      if(catalogName==c.catalogName)
        c.busy=busy;
    });
  }
}
