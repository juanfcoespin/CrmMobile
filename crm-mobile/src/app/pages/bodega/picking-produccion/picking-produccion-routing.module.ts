import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PickingProduccionPage } from './picking-produccion.page';

const routes: Routes = [
  {
    path: '',
    component: PickingProduccionPage
  },
  {
    path: 'procesar-picking-produccion',
    loadChildren: () => import('./procesar-picking-produccion/procesar-picking-produccion.module').then( m => m.ProcesarPickingProduccionPageModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PickingProduccionPageRoutingModule {}
