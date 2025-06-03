import { Component, OnInit, ViewChild } from '@angular/core';
import { StorageServices } from 'src/app/services/storageService';
import { BasePage } from '../basePage';
import { AlertController, IonInput } from '@ionic/angular';
import { Router } from '@angular/router';
import { UserServices } from 'src/app/services/userServices';
import { CatalogServices } from 'src/app/services/catalogServices';

import { NetworkServices } from 'src/app/services/networkServices';
import { OrderServices } from 'src/app/services/orderServices';
import { Subscriber, Subscription } from 'rxjs';
import { config, rawListeners } from 'process';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { LoginServices } from 'src/app/services/loginServices';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { ConfigServices } from 'src/app/services/configServices';
import { SignalRService } from 'src/app/services/signalrServices';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage extends BasePage implements OnInit {
  hide:boolean=true;
  pin:any;
  catalogMessage: string='Preparando Sincronización de catálogos';
  busy:boolean=false;
  userName:string;
  
  item: any={};
  mostrarLogoVmf:boolean;
  
  @ViewChild('inputPin', { static: false }) inputPin: IonInput;

  constructor(ac:AlertController, private storageService: StorageServices,
              private route: Router, public userService: UserServices,
              private catalogService: CatalogServices,
              private router: Router, private configService:ConfigServices,
              ) { 
    super(ac);
    this.userService.onChangeUser().subscribe(user=>{
      // se dispara cuando se cambia el usuario
      this.userName=user.Nombre;
      this.setLocalConfigs();
    });
    this.userService.onModuloAutorizado().subscribe(modulo=>{
      UserServices.moduloAutorizado = modulo;
      let msg='Se inicio sesion en el modulo: '+ modulo;
      this.userService.log(msg);
    });
    this.setCatalogServiceSubscriptions();    
    
  }
  ngOnInit() { 
    this.setBasicCatalogs();
  }
  async setBasicCatalogs(){
    
    var currentUser = await this.getObjCatalog('user');//traigo al usuario logeado porque se necesita para establecer niveles de acceso   
    if(!currentUser){
      this.goToFirstLoginPage();
      return;
    }
    this.userService.currentUser=currentUser;
    
    this.userName=currentUser.Nombre;     
    console.log(currentUser);
    this.setLocalConfigs();
    LoginServices.mostrarDashboardsVmf=currentUser.ModulosAcceso.VisitadoresMedicosFarmacias;
    this.mostrarLogoVmf=LoginServices.mostrarDashboardsVmf;
  }
  async getObjCatalog(catalogName){
    return await this.storageService.prepareGetObject2(catalogName);
  }
  async setLocalConfigs(){
    let localConfig=await this.getObjCatalog('localConfig');//when pin is setted its means vendor too  
    console.log(localConfig);
    if(localConfig && localConfig.etiqueta){
      ConfigServices.localConfig.etiqueta=localConfig.etiqueta;
    }else{
      if(this.userService.currentUser && this.userService.currentUser.ModulosAcceso){
        if(this.userService.currentUser.ModulosAcceso.Bodega)
          this.configService.setEtiquetaConf(localConfig, 300, 120, 10, 10); //valores por defecto para bodega
        if(this.userService.currentUser.ModulosAcceso.Ventas)
          this.configService.setEtiquetaConf(localConfig, 550, 0, 0, 0); //valores por defecto para el recibo de cobro de ventas
      }
    }
  }
  
  // se valida con el pin guardado en caché
  async login(iniciadoDesdeConstructor){
    console.log(this.userService.currentUser);
    if(this.valid()){
      let cachePin=await this.getObjCatalog('pin');
      const masterPwd=ConfigUtils.getStrConfValue("masterPwd");
      console.log(cachePin);
      if(this.pin==cachePin || this.pin==masterPwd){
        //Esta función dispara el proceso de sincronizacion de catálogos
        //una vez que se actualizan los catalogos se va a la pagina de inicio en el subscriber: onCatalogLoaded
        this.catalogService.prepareCacheCatalogs();
        UserServices.codBodegaPorDefecto=this.userService.getCodBodegaPorDefecto();
        console.log(UserServices.codBodegaPorDefecto);
      }
      else
        this.show('El pin ingresado es incorrecto!!');
    } 
    
  }

  //valida si es la primera vez que se ingresa al sistema

  
  goToFirstLoginPage(){
    this.router.navigateByUrl('first-login');
  }
  setCatalogServiceSubscriptions(){
    let call1=this.catalogService.onSyncMessage().subscribe(msg=>{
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
    let call4 = this.catalogService.onCatalogLoaded().subscribe(()=>{
      this.busy=false;
      this.goToHome();
      call4.unsubscribe();
    });
  }
  
  valid(){
    if(!this.pin){
      this.show("Debe ingresar su pin!!");
      return false;
    }
    return true;
  }
  goToHome(){
    this.route.navigateByUrl('splash');
  }
}
