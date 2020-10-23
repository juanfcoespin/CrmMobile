import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CarteraTotalPageRoutingModule } from './cartera-total-routing.module';

import { CarteraTotalPage } from './cartera-total.page';
import { ItemCarteraTotalComponent } from 'src/app/components/item-cartera-total/item-cartera-total.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarteraTotalPageRoutingModule
  ],
  declarations: [CarteraTotalPage, ItemCarteraTotalComponent]
})
export class CarteraTotalPageModule {}
