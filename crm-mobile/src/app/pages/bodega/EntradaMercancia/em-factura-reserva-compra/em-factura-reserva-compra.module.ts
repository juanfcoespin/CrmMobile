import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EMFacturaReservaCompraPageRoutingModule } from './em-factura-reserva-compra-routing.module';

import { EMFacturaReservaCompraPage } from './em-factura-reserva-compra.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EMFacturaReservaCompraPageRoutingModule
  ],
  declarations: [EMFacturaReservaCompraPage]
})
export class EMFacturaReservaCompraPageModule {}
