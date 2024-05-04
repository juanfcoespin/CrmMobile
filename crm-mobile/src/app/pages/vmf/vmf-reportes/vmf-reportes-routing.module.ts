import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VmfReportesPage } from './vmf-reportes.page';

const routes: Routes = [
  {
    path: '',
    component: VmfReportesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VmfReportesPageRoutingModule {}
