import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RptPedidosPage } from './rpt-pedidos.page';

const routes: Routes = [
  {
    path: '',
    component: RptPedidosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RptPedidosPageRoutingModule {}
