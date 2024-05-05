import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VisitaPage } from './visita.page';

const routes: Routes = [
  {
    path: '',
    component: VisitaPage
  },
  {
    path: 'analisis-pre-visita',
    loadChildren: () => import('./analisis-pre-visita/analisis-pre-visita.module').then( m => m.AnalisisPreVisitaPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VisitaPageRoutingModule {}
