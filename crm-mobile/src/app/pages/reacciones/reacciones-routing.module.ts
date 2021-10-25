import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReaccionesPage } from './reacciones.page';

const routes: Routes = [
  {
    path: '',
    component: ReaccionesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReaccionesPageRoutingModule {}
