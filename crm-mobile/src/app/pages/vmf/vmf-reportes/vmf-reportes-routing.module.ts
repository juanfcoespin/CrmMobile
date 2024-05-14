import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VmfReportesPage } from './vmf-reportes.page';

const routes: Routes = [
  {
    path: '',
    component: VmfReportesPage
  },  {
    path: 'rpt-productos',
    loadChildren: () => import('./rpt-productos/rpt-productos.module').then( m => m.RptProductosPageModule)
  },
  {
    path: 'rpt-visitas',
    loadChildren: () => import('./rpt-visitas/rpt-visitas.module').then( m => m.RptVisitasPageModule)
  },
  {
    path: 'rpt-pedidos',
    loadChildren: () => import('./rpt-pedidos/rpt-pedidos.module').then( m => m.RptPedidosPageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VmfReportesPageRoutingModule {}
