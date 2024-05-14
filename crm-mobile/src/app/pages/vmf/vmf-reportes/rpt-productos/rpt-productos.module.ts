import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptProductosPageRoutingModule } from './rpt-productos-routing.module';

import { RptProductosPage } from './rpt-productos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptProductosPageRoutingModule
  ],
  declarations: [RptProductosPage]
})
export class RptProductosPageModule {}
