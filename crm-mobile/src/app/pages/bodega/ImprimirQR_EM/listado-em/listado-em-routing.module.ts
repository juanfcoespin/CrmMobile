import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListadoEMPage } from './listado-em.page';

const routes: Routes = [
  {
    path: '',
    component: ListadoEMPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListadoEMPageRoutingModule {}
