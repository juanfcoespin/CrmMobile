import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EscogerTipoEMPage } from './escoger-tipo-em.page';

const routes: Routes = [
  {
    path: '',
    component: EscogerTipoEMPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EscogerTipoEMPageRoutingModule {}
