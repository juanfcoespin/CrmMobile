import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrintReciboPageRoutingModule } from './print-recibo-routing.module';

import { PrintReciboPage } from './print-recibo.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintReciboPageRoutingModule
  ],
  declarations: [PrintReciboPage]
})
export class PrintReciboPageModule {}
