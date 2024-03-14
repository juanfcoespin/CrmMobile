import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistroVMPage } from './registro-vm.page';

const routes: Routes = [
  {
    path: '',
    component: RegistroVMPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistroVMPageRoutingModule {}
