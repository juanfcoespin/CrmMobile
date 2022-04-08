import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StorageServices } from 'src/app/services/storageService';
import { VendorServices } from 'src/app/services/vendorServices';
import { ClientServices } from 'src/app/services/clientServices';

@Component({
  selector: 'app-config-vendor',
  templateUrl: './config-vendor.page.html',
  styleUrls: ['./config-vendor.page.scss'],
})
export class ConfigVendorPage implements OnInit {

  catalogsDeleting: boolean=false;
  
  //@Input()
  //mostrar: boolean=false; //por alguna extraña razón en el menu del cliente siempre se muestra este componente al dar click en cualquier opocion

  constructor(
    private route: Router, 
    private catalogService: CatalogServices, 
    private storageService: StorageServices,
    private vendorServices: VendorServices,
    private clientService: ClientServices) {

  }

  ngOnInit() {
    console.log('entro a config vendor');
  }
  changeVendor(){
    this.vendorServices.pin=null;
    this.vendorServices.currentVendor=null;
    this.clientService.selectedClient=null;
    this.catalogsDeleting=true;
    let call=this.storageService.onObjRemoved().subscribe(()=>{
      call.unsubscribe();
      console.log('pin removed');
      let call2=this.storageService.onObjRemoved().subscribe(()=>{
        call2.unsubscribe();
        console.log('vendor removed');
        let call3=this.catalogService.onCatalogsRemoved().subscribe(()=>{
          call3.unsubscribe();
          this.catalogsDeleting=false;
          this.route.navigateByUrl('first-login');
        });
        this.catalogService.clearCacheCatalogs();
      });
      this.storageService.removeObject('vendor');
    });
    this.storageService.removeObject('pin');
  }

}
