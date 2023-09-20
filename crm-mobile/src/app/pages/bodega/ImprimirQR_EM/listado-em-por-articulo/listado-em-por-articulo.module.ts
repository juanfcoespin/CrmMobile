import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListadoEmPorArticuloPageRoutingModule } from './listado-em-por-articulo-routing.module';

import { ListadoEmPorArticuloPage } from './listado-em-por-articulo.page';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { QRCodeModule } from 'angularx-qrcode';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { PrintQrEMPage } from '../../print-qr-em/print-qr-em.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoadingModule,
    ListadoEmPorArticuloPageRoutingModule,
    QRCodeModule
  ],
  declarations: [ListadoEmPorArticuloPage, SearchComboComponent, PrintQrEMPage]
})
export class ListadoEmPorArticuloPageModule {}
