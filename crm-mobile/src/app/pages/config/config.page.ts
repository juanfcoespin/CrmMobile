import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-config',
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
})
export class ConfigPage extends BasePage implements OnInit {

  catalogMessage: string='Preparando Sincronización de catálogos';
  busy:boolean=false;
  constructor(public ac:AlertController, public catalogService: CatalogServices) { 
    super(ac);
    this.setCatalogServiceSubscriptions();
  }

  ngOnInit() {
  }
  sincronizarTodos(){
    this.catalogService.sincronizarTodos();
    //this.catalogService.sincronizarTodos(['infoVisitador','visitasPendientes']);
  }
  setCatalogServiceSubscriptions(){
    this.catalogService.onSyncMessage().subscribe(msg=>{
      this.catalogMessage=msg;
    });
    let call2=this.catalogService.onErrorToSyncCatalog().subscribe(err=>{
      call2.unsubscribe();
      console.log(err);
      this.show(err);
      this.busy=false;
    });
    let call3=this.catalogService.onSincronizandoCatalogos().subscribe(()=>{
      //para que muestre al usuario que se están 
      //sincronizando los catálogos
      call3.unsubscribe();
      this.busy=true;
    });
    this.catalogService.onCatalogLoaded().subscribe(()=>{
      this.busy=false;
    });
  }
  

}
