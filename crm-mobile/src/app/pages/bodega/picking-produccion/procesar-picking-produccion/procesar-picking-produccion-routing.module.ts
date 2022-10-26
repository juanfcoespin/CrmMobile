import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProcesarPickingProduccionPage } from './procesar-picking-produccion.page';

const routes: Routes = [
  {
    path: '',
    component: ProcesarPickingProduccionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProcesarPickingProduccionPageRoutingModule {}
