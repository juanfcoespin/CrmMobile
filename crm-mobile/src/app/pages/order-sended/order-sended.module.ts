import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OrderSendedPageRoutingModule } from './order-sended-routing.module';

import { OrderSendedPage } from './order-sended.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderSendedPageRoutingModule
  ],
  declarations: [OrderSendedPage]
})
export class OrderSendedPageModule {}
