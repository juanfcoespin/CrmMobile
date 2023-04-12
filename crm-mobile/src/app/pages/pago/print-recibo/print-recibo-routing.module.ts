import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PrintReciboPage } from './print-recibo.page';

const routes: Routes = [
  {
    path: '',
    component: PrintReciboPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PrintReciboPageRoutingModule {}
