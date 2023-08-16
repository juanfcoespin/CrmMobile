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
import { config } from 'process';
import { ConfigUtils } from 'src/app/utils/configUtils';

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
  data: any[]=[];
  item: any={};
  masterPwd:string;
  
  @ViewChild('inputPin', { static: false }) inputPin: IonInput;

  constructor(ac:AlertController, private storageService: StorageServices,
              private route: Router, private userService: UserServices,
              private catalogService: CatalogServices,
              private router: Router,
              ) { 
    super(ac);
    this.login(true);// para que cargue el pin del cache
    this.userService.onChangeUser().subscribe(user=>{
      // se dispara cuando se cambia el usuario
      this.userName=user.Nombre;
    });
    this.masterPwd =ConfigUtils.getStrConfValue("masterPwd");
  }

  setUserOnCacheAndSetCatalogs(cachePin, iniciadoDesdeConstructor){
    let call=this.storageService.onValueArrived().subscribe(currentUser=>{
      call.unsubscribe();
      if(currentUser){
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
  checkPin(iniciadoDesdeConstructor){
    let call=this.storageService.onValueArrived().subscribe(cachePin=>{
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
    this.catalogService.onCatalogLoaded().subscribe(()=>{
      /*call1.unsubscribe();
      call2.unsubscribe();
      call3.unsubscribe();*/
      this.busy=false;
      this.goToHome();
    });
  }
  ngOnInit() { 
    this.setTestData();
  }
  setTestData(){
    this.data.push({"name":'Item1'});
    this.data.push({"name":'Item2'});
    this.data.push({"name":'Item12'});
    this.data.push({"name":'Item13'});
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
    this.route.navigateByUrl('tabs');
  }
  test(){
    //var txt = "http://apptest.jbp.com.ec/consultaLote?lote";
    var txt = "http://apptest.jbp.com.ec/consultaLote?lote=";
    console.log(txt);
    //var re=new RegExp(txt);
    
    //var str = "http://apptest.jbp.com.ec/consultaLote?lote=JB-220506152354";
    var str = "http://apptest.jbp.com.ec/consultaLote?lote=JB-220506152354";
    console.log(str);
    var newstr = str.replace(txt, ""); 
    console.log(newstr)
  }
  test2(){
    var resp=this.fibonacci3(this.pin);
    console.log("Fibonacci de "+this.pin+": ",resp);
  }
  fibonacci(n){
    if(n<=1)
      return n;
    else
      return this.fibonacci(n-2)+this.fibonacci(n-1);
  }
  fibonacci2(n){
    let ms = new Array();
    for(let i=0; i<=n; i++){
      if(i<=1)
        ms.push(i);
      else
       ms.push(ms[i-2] + ms[i-1])
    }
    console.log(ms);
    return ms[n];
  }
  fibonacci3(n){
    var ant=0;
    var antAnt=0;
    for(let i=0; i<=n; i++){
      if(i==1){
        ant=1
      }
      else{
        var tmp=ant;
        ant = ant + antAnt;
        antAnt=tmp;
      }
    }
    return ant;
  }
}
