import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListadoEmPorArticuloPage } from './listado-em-por-articulo.page';

const routes: Routes = [
  {
    path: '',
    component: ListadoEmPorArticuloPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListadoEmPorArticuloPageRoutingModule {}
