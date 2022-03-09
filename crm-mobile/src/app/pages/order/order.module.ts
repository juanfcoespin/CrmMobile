import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { OrderPageRoutingModule } from './order-routing.module';
import { OrderPage } from './order.page';
import { ClientInfoModule } from 'src/app/components/client-info/client-info.module';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { ProductInfoModule } from 'src/app/components/product-info/product-info.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderPageRoutingModule,
    ClientInfoModule,
    ProductInfoModule,
    LoadingModule
  ],
  declarations: [OrderPage]
})
export class OrderPageModule {}
