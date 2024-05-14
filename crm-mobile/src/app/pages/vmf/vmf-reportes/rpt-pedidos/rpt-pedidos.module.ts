import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptPedidosPageRoutingModule } from './rpt-pedidos-routing.module';

import { RptPedidosPage } from './rpt-pedidos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptPedidosPageRoutingModule
  ],
  declarations: [RptPedidosPage]
})
export class RptPedidosPageModule {}
