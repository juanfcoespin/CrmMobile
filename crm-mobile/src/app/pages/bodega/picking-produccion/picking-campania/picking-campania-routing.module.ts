import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PickingCampaniaPage } from './picking-campania.page';

const routes: Routes = [
  {
    path: '',
    component: PickingCampaniaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PickingCampaniaPageRoutingModule {}
