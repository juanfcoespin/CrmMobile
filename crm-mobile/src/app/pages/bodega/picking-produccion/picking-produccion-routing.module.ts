import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PickingProduccionPage } from './picking-produccion.page';

const routes: Routes = [
  {
    path: '',
    component: PickingProduccionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PickingProduccionPageRoutingModule {}
