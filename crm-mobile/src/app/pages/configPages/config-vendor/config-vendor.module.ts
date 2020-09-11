import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfigVendorPageRoutingModule } from './config-vendor-routing.module';

import { ConfigVendorPage } from './config-vendor.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfigVendorPageRoutingModule
  ],
  declarations: [ConfigVendorPage]
})
export class ConfigVendorPageModule {}
