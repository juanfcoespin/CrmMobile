import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CarteraTotalPage } from './cartera-total.page';

const routes: Routes = [
  {
    path: '',
    component: CarteraTotalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarteraTotalPageRoutingModule {}
