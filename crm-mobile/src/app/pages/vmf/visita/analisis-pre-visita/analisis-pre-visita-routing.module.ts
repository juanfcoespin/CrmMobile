import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AnalisisPreVisitaPage } from './analisis-pre-visita.page';

const routes: Routes = [
  {
    path: '',
    component: AnalisisPreVisitaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AnalisisPreVisitaPageRoutingModule {}
