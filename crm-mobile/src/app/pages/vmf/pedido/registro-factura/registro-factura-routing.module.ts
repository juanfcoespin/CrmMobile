import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistroFacturaPage } from './registro-factura.page';

const routes: Routes = [
  {
    path: '',
    component: RegistroFacturaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistroFacturaPageRoutingModule {}
