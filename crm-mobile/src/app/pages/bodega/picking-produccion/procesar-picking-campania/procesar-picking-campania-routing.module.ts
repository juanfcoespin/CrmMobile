import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProcesarPickingCampaniaPage } from './procesar-picking-campania.page';

const routes: Routes = [
  {
    path: '',
    component: ProcesarPickingCampaniaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProcesarPickingCampaniaPageRoutingModule {}
