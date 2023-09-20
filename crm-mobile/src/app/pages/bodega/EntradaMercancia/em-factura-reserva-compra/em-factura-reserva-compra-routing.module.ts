import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EMFacturaReservaCompraPage } from './em-factura-reserva-compra.page';

const routes: Routes = [
  {
    path: '',
    component: EMFacturaReservaCompraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EMFacturaReservaCompraPageRoutingModule {}
