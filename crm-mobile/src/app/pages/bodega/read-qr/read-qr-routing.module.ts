import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReadQrPage } from './read-qr.page';

const routes: Routes = [
  {
    path: '',
    component: ReadQrPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReadQrPageRoutingModule {}
