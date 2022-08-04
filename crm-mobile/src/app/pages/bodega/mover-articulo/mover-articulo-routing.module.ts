import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MoverArticuloPage } from './mover-articulo.page';

const routes: Routes = [
  {
    path: '',
    component: MoverArticuloPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MoverArticuloPageRoutingModule {}
