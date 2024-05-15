import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptProductosPageRoutingModule } from './rpt-productos-routing.module';

import { RptProductosPage } from './rpt-productos.page';
import { LoadingComponent } from 'src/app/components/loading/loading.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptProductosPageRoutingModule
  ],
  declarations: [RptProductosPage, LoadingComponent]
})
export class RptProductosPageModule {}
