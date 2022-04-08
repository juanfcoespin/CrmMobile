import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ConfigVendorPage } from './config-vendor.page';

@NgModule({
  declarations: [ConfigVendorPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
  exports: [ConfigVendorPage]
})
export class ConfigVendorPageModule {}
