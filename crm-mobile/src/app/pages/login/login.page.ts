import { Component, OnInit, ViewChild } from '@angular/core';
import { StorageServices } from 'src/app/services/storageService';
import { BasePage } from '../basePage';
import { AlertController, IonInput } from '@ionic/angular';
import { Router } from '@angular/router';
import { VendorServices } from 'src/app/services/vendorServices';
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
  vendorName:string;

  //@ViewChild("inputPin") inputPin;
  @ViewChild('inputPin', { static: false }) inputPin: IonInput;

  constructor(ac:AlertController, private storageService: StorageServices,
              private route: Router, private vendorService: VendorServices,
              private catalogService: CatalogServices
              ) { 
    super(ac);
    console.log(vendorService.pin);
    let call=storageService.onValueArrived().subscribe(obj=>{
      call.unsubscribe();
      if(obj){
        console.log(obj);
        this.vendorService.currentVendor=obj;
        this.vendorName=obj.Nombre;
      }
      this.setCatalogServiceSubscriptions(); 
      this.catalogService.prepareCacheCatalogs();
    });
    this.storageService.prepareGetObject('vendor');
  }
  setCatalogServiceSubscriptions(){
    let call1=this.catalogService.onSyncMessage().subscribe(msg=>{
      console.log(msg);
      this.catalogMessage=msg;
    });
    
    let call2=this.catalogService.onErrorToSyncCatalog().subscribe(()=>{
      call2.unsubscribe();
      this.busy=false;
    });
    
    let call3=this.catalogService.onNeedSyncAllCatalogs().subscribe(()=>{
      call3.unsubscribe();
      if(this.vendorService.pin && !this.busy){
        console.log('need sync');
        this.busy=true;
        this.catalogService.prepareSyncCatalogs();
      }
    });
    let call4=this.catalogService.onSyncAllCompleate().subscribe(()=>{
      call1.unsubscribe();
      call2.unsubscribe();
      call3.unsubscribe();
      call4.unsubscribe();
      this.busy=false;
    });
  }
  ngOnInit() { }
  ionViewWillEnter(){
    //set autofocus on ionInput "inputPin"
    setTimeout(() => this.inputPin.setFocus(), 300);
  }

  login(){
    if(this.valid()){
      if(this.pin==this.vendorService.pin)
        this.goToHome();
      else
        this.show('El pin ingresado es incorrecto!!');
    }
  }
  redondear(){
    console.log(this.pin);
    const resp=Number(this.pin).toFixed(4);//Math.round(this.pin);
    console.log(resp);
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
