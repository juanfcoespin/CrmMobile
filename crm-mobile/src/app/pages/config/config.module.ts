import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfigPageRoutingModule } from './config-routing.module';

import { ConfigPage } from './config.page';
import { SyncCatalogsPage } from '../configPages/sync-catalogs/sync-catalogs.page';
import { ConfigVendorPage } from '../configPages/config-vendor/config-vendor.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfigPageRoutingModule
  ],
  declarations: [ConfigPage, SyncCatalogsPage, ConfigVendorPage]
})
export class ConfigPageModule {}
