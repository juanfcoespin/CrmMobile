import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfigPageRoutingModule } from './config-routing.module';

import { ConfigPage } from './config.page';
import { SyncCatalogsPage } from '../configPages/sync-catalogs/sync-catalogs.page';
import { ConfigVendorPageModule } from '../configPages/config-vendor/config-vendor.module';
import { SyncCatalogsPageModule } from '../configPages/sync-catalogs/sync-catalogs.module';
import { LoadingComponent } from 'src/app/components/loading/loading.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConfigPageRoutingModule,
    ConfigVendorPageModule,
    SyncCatalogsPageModule
  ],
  declarations: [ConfigPage, LoadingComponent]
})
export class ConfigPageModule {}
