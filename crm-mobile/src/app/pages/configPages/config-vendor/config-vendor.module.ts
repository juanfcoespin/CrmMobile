import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ConfigVendorPageRoutingModule } from './config-vendor-routing.module';
import { ConfigVendorPage } from './config-vendor.page';

@NgModule({
  declarations: [ConfigVendorPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfigVendorPageRoutingModule
  ],
  exports: [ConfigVendorPage]
})
export class ConfigVendorPageModule {}
