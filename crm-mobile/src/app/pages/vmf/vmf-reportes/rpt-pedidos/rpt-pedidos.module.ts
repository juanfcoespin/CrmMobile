import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptPedidosPageRoutingModule } from './rpt-pedidos-routing.module';

import { RptPedidosPage } from './rpt-pedidos.page';
import { LoadingComponent } from 'src/app/components/loading/loading.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptPedidosPageRoutingModule
  ],
  declarations: [RptPedidosPage, LoadingComponent]
})
export class RptPedidosPageModule {}
