import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OrderPageRoutingModule } from './order-routing.module';

import { OrderPage } from './order.page';
import { ProductInfoComponent } from 'src/app/components/product-info/product-info.component';
import { LoadingComponent } from 'src/app/components/loading/loading.component';
import { ClientInfoComponent } from 'src/app/components/client-info/client-info.component';
import { ShowMoreComponent } from 'src/app/components/show-more/show-more.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderPageRoutingModule
  ],
  declarations: [OrderPage, ProductInfoComponent, LoadingComponent, ClientInfoComponent, ShowMoreComponent]
})
export class OrderPageModule {}
