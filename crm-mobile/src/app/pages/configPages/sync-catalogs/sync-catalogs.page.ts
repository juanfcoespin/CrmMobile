import { Component, OnInit } from '@angular/core';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-sync-catalogs',
  templateUrl: './sync-catalogs.page.html',
  styleUrls: ['./sync-catalogs.page.scss'],
})
export class SyncCatalogsPage extends BasePage implements OnInit {
  cacheCatalogsToProcess: any[]=[];
  catalogArray: any[]=[
    {name: "Cartera", catalogName: 'cartera', busy: false, date: ''},
    {name: "Clientes", catalogName: 'clients', busy: true, date: ''},
    {name: "Productos", catalogName: 'products', busy: false, date: ''}
  ];
  constructor(ac: AlertController, private storageService: StorageServices) { 
    super(ac);
  }

  ngOnInit() {
    this.catalogArray.forEach(c=>{
      this.cacheCatalogsToProcess.push(c.catalogName);
    });
    this.setCatalogDate(this.cacheCatalogsToProcess[0]);
  }
  syncCatalog(name){
    this.show(name);
  }
  setCatalogDate(catalogName){
    let call=this.storageService.onValueArrived().subscribe(catalog=>{
      call.unsubscribe();
      this.removeCacheItemToProcess(catalogName);
      this.catalogArray.forEach(c=>{
        if(c.catalogName==catalogName){
          c.date=(catalog)?catalog.date:'(Nunca sincronizado)';
        }
      });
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
}
