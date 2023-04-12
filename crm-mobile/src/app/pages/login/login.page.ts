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

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage extends BasePage implements OnInit {
  hide:boolean=true;
  pin:number;
  catalogMessage: string='Preparando Sincronización de catálogos';
  busy:boolean=false;
  userName:string;
  //@ViewChild("inputPin") inputPin;
  @ViewChild('inputPin', { static: false }) inputPin: IonInput;

  constructor(ac:AlertController, private storageService: StorageServices,
              private route: Router, private userService: UserServices,
              private catalogService: CatalogServices,
              private router: Router,
              ) { 
    super(ac);
    this.setCatalogServiceSubscriptions(); 
    this.checkPin();
    this.userService.onModuloAutorizado().subscribe(modulo=>{
      let msg='Se inicio sesion en el modulo: '+ modulo;
      this.userService.log(msg);
    });
  }
  setUserOnCache(){
    let call=this.storageService.onValueArrived().subscribe(obj=>{
      call.unsubscribe();
      if(obj){
        this.userService.currentUser=obj;
        this.userName=obj.Nombre;
       }
    });
    this.storageService.prepareGetObject('user');
  }
  //valida si es la primera vez que se ingresa al sistema
  checkPin(){
    let call=this.storageService.onValueArrived().subscribe(obj=>{
      call.unsubscribe();
      if(!obj)
        this.goToFirstLoginPage();
      this.setUserOnCache();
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
      this.show(err);
      this.busy=false;
    });
    let call3=this.catalogService.onSincronizandoCatalogos().subscribe(()=>{
      //para que muestre al usuario que se están 
      //sincronizando los catálogos
      call3.unsubscribe();
      this.busy=true;
    });
    let call4=this.catalogService.onCatalogLoaded().subscribe(()=>{
      call1.unsubscribe();
      call4.unsubscribe();
      this.busy=false;
      this.goToHome();
      this.setUserOnCache();
    });
  }
  data: any[]=[];
  item: any={};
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
  async login(){
    let call=this.storageService.onValueArrived().subscribe(cachePin=>{
      call.unsubscribe();
      if(cachePin){ 
        if(this.valid()){
          if(this.pin==cachePin){
            
            let call2=this.storageService.onValueArrived().subscribe(currentUser=>{
              call2.unsubscribe();
              this.userService.currentUser=currentUser;
              //Esta función dispara el proceso de sincronizacion de catálogos
              //una vez que se actualizan los catalogos se va a la pagina de inicio en el subscriber: onCatalogLoaded
              console.log(currentUser);
              this.catalogService.prepareCacheCatalogs();
              
            });
            this.storageService.prepareGetObject('user'); //traigo al usuario logeado porque se necesita para establecer niveles de acceso        
          }
          else
            this.show('El pin ingresado es incorrecto!!');
        }    
      }
    });
    this.storageService.prepareGetObject('pin');//when pin is setted its means vendor too  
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
