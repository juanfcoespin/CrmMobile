import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfigVendorPage } from './config-vendor.page';

const routes: Routes = [
  {
    path: '',
    component: ConfigVendorPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConfigVendorPageRoutingModule {}
