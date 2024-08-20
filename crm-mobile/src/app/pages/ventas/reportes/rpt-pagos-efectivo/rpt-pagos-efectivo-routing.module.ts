import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RptPagosEfectivoPage } from './rpt-pagos-efectivo.page';

const routes: Routes = [
  {
    path: '',
    component: RptPagosEfectivoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RptPagosEfectivoPageRoutingModule {}
