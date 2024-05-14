import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RptProductosPage } from './rpt-productos.page';

const routes: Routes = [
  {
    path: '',
    component: RptProductosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RptProductosPageRoutingModule {}
