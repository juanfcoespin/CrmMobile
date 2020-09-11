import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-config-vendor',
  templateUrl: './config-vendor.page.html',
  styleUrls: ['./config-vendor.page.scss'],
})
export class ConfigVendorPage implements OnInit {

  catalogsDeleting: boolean=false;
  constructor(
    private route: Router, 
    private catalogService: CatalogServices, 
    private storageService: StorageServices) {

  }

  ngOnInit() {
  
  }
  changeVendor(){
    this.catalogsDeleting=true;
    let call=this.storageService.onObjSetted().subscribe(()=>{
      call.unsubscribe();
      console.log('pin encered');
      let call2=this.storageService.onObjRemoved().subscribe(()=>{
        call2.unsubscribe();
        console.log('vendor deleted');
        let call3=this.catalogService.onCatalogsRemoved().subscribe(()=>{
          console.log('catalogs removed');
          call3.unsubscribe();
          this.catalogsDeleting=false;
          this.route.navigateByUrl('first-login');
        });
        this.catalogService.clearCacheCatalogs();
      });
      this.storageService.removeObject('vendor');
    });
    this.storageService.setObject('pin',0);
  }

}
