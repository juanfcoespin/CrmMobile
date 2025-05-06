import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MoverArticuloDePesajePage } from './mover-articulo-de-pesaje.page';

const routes: Routes = [
  {
    path: '',
    component: MoverArticuloDePesajePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MoverArticuloDePesajePageRoutingModule {}
