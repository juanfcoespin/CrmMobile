import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EntradaMercanciaCompraPage } from './entrada-mercancia-compra.page';

const routes: Routes = [
  {
    path: '',
    component: EntradaMercanciaCompraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EntradaMercanciaCompraPageRoutingModule {}
