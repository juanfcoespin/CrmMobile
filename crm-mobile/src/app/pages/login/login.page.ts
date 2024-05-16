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
        console.log(currentUser);
        LoginServices.mostrarDashboards= currentUser.ModulosAcceso.VisitadoresMedicosFarmacias;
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
    let call4 = this.catalogService.onCatalogLoaded().subscribe(()=>{
      this.busy=false;
      this.goToHome();
      call4.unsubscribe();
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
    this.route.navigateByUrl('splash');
  }

  //Funciones y algoritmos de pruebas de desarrollo de software
  test(){
    console.log('Fibonnacci de '+this.pin+':');
    console.log("Recursivo:");
    console.log(this.fibonacci(this.pin));
    console.log("Iterativo1:");
    console.log(this.fibonacci2(this.pin));
    console.log("Iterativo2:");
    console.log(this.fibonacci3(this.pin));
    let raiz=this.getRaiz();
    console.log(raiz);
    const loteGranel=this.getLoteGranel2(raiz);
    console.log(loteGranel);
  }
  
  getRaiz(){
    var n1=this.getNodo(1,false);
    var n2=this.getNodo(2,false);
    var n3=this.getNodo(3,false);
    var n4=this.getNodo(4,false);
    var n5=this.getNodo(5,false);
    var n6=this.getNodo(6,false);
    var n7=this.getNodo(7,false);
    var n8=this.getNodo(8,false);
    var n9=this.getNodo(9,true);
    var n10=this.getNodo(10,false);
    
    n1.hijos.push(n2);
    n2.nodoPadre=n1;
    n1.hijos.push(n3);
    n3.nodoPadre=n1;
    n1.hijos.push(n4);
    n4.nodoPadre=n1;

    n2.hijos.push(n5);
    n5.nodoPadre=n2;
    n2.hijos.push(n6);
    n6.nodoPadre=n2;
    n2.hijos.push(n7);
    n7.nodoPadre=n2;

    n6.hijos.push(n8);
    n8.nodoPadre=n6;
    n6.hijos.push(n9);
    n9.nodoPadre=n6;
    n6.hijos.push(n10);
    n10.nodoPadre=n6;
    return n1;
  }
  getNodo(lote, esGranel){
    var ms:any={};
    ms.lote=lote;
    ms.procesado=false;
    ms.esGranel=esGranel;
    ms.hijos=[];
    return ms;
  }
  getLoteGranel(nodo){
    console.log(nodo.lote);
    if(nodo.esGranel)
      return 'granel: '+nodo.lote;
    else{
      
      nodo.procesado=true;
      for(let hijo of nodo.hijos){
        if(!hijo.procesado)
          return this.getLoteGranel(hijo);
      }
      if(!nodo.nodoPadre)
        return "No se encontro granel!!";
      else
        return this.getLoteGranel(nodo.nodoPadre);
    }
  }
  getLoteGranel2(nodo){
    while(!nodo.esGranel){
      console.log(nodo.lote);
      let exitFor=false;
      for(let hijo of nodo.hijos){
        if(!hijo.procesado && !exitFor){
          hijo.procesado=true;
          nodo=hijo;
          exitFor=true;
        }
      }
      if(!exitFor){
        if(!nodo.nodoPadre)
          return "No se encontro granel!!";
        else
          nodo=nodo.nodoPadre;
      }
    }
    return 'granel: '+nodo.lote;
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
