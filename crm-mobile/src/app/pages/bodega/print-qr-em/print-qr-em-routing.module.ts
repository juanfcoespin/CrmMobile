import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PrintQrEMPage } from './print-qr-em.page';

const routes: Routes = [
  {
    path: '',
    component: PrintQrEMPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PrintQrEMPageRoutingModule {}
