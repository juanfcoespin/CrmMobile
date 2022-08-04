import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MoverArticuloPageRoutingModule } from './mover-articulo-routing.module';

import { MoverArticuloPage } from './mover-articulo.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MoverArticuloPageRoutingModule
  ],
  declarations: [MoverArticuloPage]
})
export class MoverArticuloPageModule {}
