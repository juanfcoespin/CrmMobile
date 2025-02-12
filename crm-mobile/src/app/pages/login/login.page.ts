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
  masterPwd:string;
  mostrarLogoVmf:boolean;
  
  @ViewChild('inputPin', { static: false }) inputPin: IonInput;

  constructor(ac:AlertController, private storageService: StorageServices,
              private route: Router, public userService: UserServices,
              private catalogService: CatalogServices,
              private router: Router, private configService:ConfigServices
              ) { 
    super(ac);
    
    
    this.userService.onChangeUser().subscribe(user=>{
      // se dispara cuando se cambia el usuario
      this.userName=user.Nombre;
      this.setLocalConfigs();
    });
    this.masterPwd =ConfigUtils.getStrConfValue("masterPwd");
  }

  setUserOnCacheAndSetCatalogs(cachePin, iniciadoDesdeConstructor){
    let call=this.storageService.onValueArrived().subscribe(currentUser=>{
      console.log(currentUser);
      call.unsubscribe();
      if(currentUser){
        LoginServices.mostrarDashboardsVmf= currentUser.ModulosAcceso.VisitadoresMedicosFarmacias;
        this.mostrarLogoVmf=LoginServices.mostrarDashboardsVmf;
        this.userService.currentUser=currentUser;
        this.userName=currentUser.Nombre;
        if(!iniciadoDesdeConstructor && this.valid()){
          if(this.pin==cachePin || this.pin==this.masterPwd){
            //Esta función dispara el proceso de sincronizacion de catálogos
            //una vez que se actualizan los catalogos se va a la pagina de inicio en el subscriber: onCatalogLoaded
            this.catalogService.prepareCacheCatalogs();
          }
          else
            this.show('El pin ingresado es incorrecto!!');
        }   
       }
    });
    this.storageService.prepareGetObject('user');//traigo al usuario logeado porque se necesita para establecer niveles de acceso        
  }
  //valida si es la primera vez que se ingresa al sistema
  setLocalConfigs(){
    console.log("entro");
    console.log(this.userService.currentUser);
    let call=this.storageService.onValueArrived().subscribe(localConfig=>{
      call.unsubscribe();
      console.log(localConfig);
      if(localConfig && localConfig.etiqueta){
        ConfigServices.localConfig.etiqueta=localConfig.etiqueta;
      }else{
        if(this.userService.currentUser && this.userService.currentUser.ModulosAcceso){
          if(this.userService.currentUser.ModulosAcceso.Bodega)
            this.configService.setEtiquetaConf(localConfig, 300, 120, 10, 10); //valores por defecto
          if(this.userService.currentUser.ModulosAcceso.Ventas)
            this.configService.setEtiquetaConf(localConfig, 220, 0, 0, 0); //valores por defecto
        }
        
      }
      this.login(true);// para que cargue el pin del cache
    });
    this.storageService.prepareGetObject('localConfig');//when pin is setted its means vendor too  
  }
  checkPin(iniciadoDesdeConstructor){
    let call=this.storageService.onValueArrived().subscribe(cachePin=>{
      console.log(cachePin);
      call.unsubscribe();
      if(!cachePin)
        this.goToFirstLoginPage();
      this.setUserOnCacheAndSetCatalogs(cachePin, iniciadoDesdeConstructor);
    });
    this.storageService.prepareGetObject('pin');//when pin is setted its means vendor too  
  }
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
      this.setLocalConfigs();
      this.goToHome();
      call4.unsubscribe();
    });
  }
  ngOnInit() { 
    
  }
  
  // se valida con el pin guardado en caché
  async login(iniciadoDesdeConstructor){
    this.setCatalogServiceSubscriptions(); 
    
    this.checkPin(iniciadoDesdeConstructor);
    this.userService.onModuloAutorizado().subscribe(modulo=>{
      UserServices.moduloAutorizado = modulo;
      let msg='Se inicio sesion en el modulo: '+ modulo;
      this.userService.log(msg);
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
