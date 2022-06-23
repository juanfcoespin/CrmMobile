import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistroEMPage } from './registro-em.page';

const routes: Routes = [
  {
    path: '',
    component: RegistroEMPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistroEMPageRoutingModule {}
