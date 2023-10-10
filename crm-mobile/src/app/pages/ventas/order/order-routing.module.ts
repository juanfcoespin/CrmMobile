import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

import { OrderPage } from './order.page';

const routes: Routes = [
  {
    path: '',
    component: OrderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  declarations: [SearchComboComponent],
  exports: [RouterModule],
})
export class OrderPageRoutingModule {}
