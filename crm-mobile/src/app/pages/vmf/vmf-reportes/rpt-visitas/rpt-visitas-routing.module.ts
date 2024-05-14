import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RptVisitasPage } from './rpt-visitas.page';

const routes: Routes = [
  {
    path: '',
    component: RptVisitasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RptVisitasPageRoutingModule {}
