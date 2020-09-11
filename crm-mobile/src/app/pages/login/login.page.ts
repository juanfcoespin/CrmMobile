import { Component, OnInit } from '@angular/core';
import { StorageServices } from 'src/app/services/storageService';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { VendorServices } from 'src/app/services/vendorServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { NetworkServices } from 'src/app/services/networkServices';
import { OrderServices } from 'src/app/services/orderServices';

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
  private needSync:boolean=false;
  constructor(ac:AlertController, private storageService: StorageServices,
              private route: Router, private vendorService: VendorServices,
              private catalogService: CatalogServices, networkService: NetworkServices
              ) { 
    super(ac);
    console.log(vendorService.pin);
    // networkService.onNetworkChange().subscribe(online=>{
    //   if(this.needSync && online && 
    //     vendorService.pin &&
    //     vendorService.currentVendor && 
    //     vendorService.currentVendor.IdVendor){
    //     this.catalogService.prepareSyncCatalogs();
    //   }
    // })
    let call=storageService.onValueArrived().subscribe(obj=>{
      call.unsubscribe();
      console.log(obj);
      if(obj){
        this.vendorService.currentVendor=obj;
        this.vendorName=obj.Nombre;
        
      }
    });
    catalogService.onShow().subscribe(msg=>this.show(msg));
    catalogService.onSyncMessage().subscribe(msg=>{
      console.log(msg);
      this.catalogMessage=msg;
    });
    catalogService.onSyncAllCompleate().subscribe(()=>{
      this.busy=false;
      this.needSync=false;
    });
    catalogService.onNeedSyncAllCatalogs().subscribe(()=>{
      console.log('need sync');
      this.busy=true;
      this.catalogService.prepareSyncCatalogs();
    });
  }

  ngOnInit() {
    this.storageService.prepareGetObject('vendor');  
    this.catalogService.prepareCacheCatalogs();
  }

  login(){
    if(this.valid()){
      if(this.pin==this.vendorService.pin)
        this.goToHome();
      else
        this.show('El pin ingresado es incorrecto!!');
    }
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
}
