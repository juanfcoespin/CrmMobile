import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EMFacturaReservaCompraPageRoutingModule } from './em-factura-reserva-compra-routing.module';

import { EMFacturaReservaCompraPage } from './em-factura-reserva-compra.page';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EMFacturaReservaCompraPageRoutingModule,
    LoadingModule
  ],
  declarations: [EMFacturaReservaCompraPage, SearchComboComponent]
})
export class EMFacturaReservaCompraPageModule {}
