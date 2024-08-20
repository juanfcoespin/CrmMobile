import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptPagosEfectivoPageRoutingModule } from './rpt-pagos-efectivo-routing.module';

import { RptPagosEfectivoPage } from './rpt-pagos-efectivo.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptPagosEfectivoPageRoutingModule
  ],
  declarations: [RptPagosEfectivoPage]
})
export class RptPagosEfectivoPageModule {}
