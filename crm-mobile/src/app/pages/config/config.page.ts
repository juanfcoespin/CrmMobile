import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { UserServices } from 'src/app/services/userServices';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { ConfigServices } from 'src/app/services/configServices';

@Component({
  selector: 'app-config',
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
})
export class ConfigPage extends BasePage implements OnInit {
  esPerfilBodega:boolean;
  configBodega:any={};
  catalogMessage: string='Preparando Sincronización de catálogos';
  busy:boolean=false;
  constructor(public ac:AlertController, public catalogService: CatalogServices, 
    private userService:UserServices, private configService:ConfigServices) { 
    super(ac);
    this.setCatalogServiceSubscriptions();
    if(this.userService.currentUser &&  this.userService.currentUser.ModulosAcceso){
      this.esPerfilBodega=this.userService.currentUser.ModulosAcceso.Bodega;
    }
    if(ConfigServices.localConfig && ConfigServices.localConfig.bodega){
      this.configBodega=ConfigServices.localConfig.bodega;
    }
  }

  ngOnInit() {
  }
  guardarConfigBodega(){
    this.configService.setBodegaConf(ConfigServices.localConfig, this.configBodega.ancho, this.configBodega.alto, this.configBodega.left, this.configBodega.top);
    this.show("Se ha guardado la configuración Correctamente!!");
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
