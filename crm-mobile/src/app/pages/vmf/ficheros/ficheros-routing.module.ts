import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FicherosPage } from './ficheros.page';

const routes: Routes = [
  {
    path: '',
    component: FicherosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FicherosPageRoutingModule {}
