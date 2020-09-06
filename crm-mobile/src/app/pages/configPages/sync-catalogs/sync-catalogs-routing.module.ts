import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SyncCatalogsPage } from './sync-catalogs.page';

const routes: Routes = [
  {
    path: '',
    component: SyncCatalogsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SyncCatalogsPageRoutingModule {}
