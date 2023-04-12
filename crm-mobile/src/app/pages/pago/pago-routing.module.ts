import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PagoPage } from './pago.page';

const routes: Routes = [
  {
    path: '',
    component: PagoPage
  },  {
    path: 'print-recibo',
    loadChildren: () => import('./print-recibo/print-recibo.module').then( m => m.PrintReciboPageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagoPageRoutingModule {}
