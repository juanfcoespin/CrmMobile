import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListadoEMPageRoutingModule } from './listado-em-routing.module';

import { ListadoEMPage } from './listado-em.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { QRCodeModule } from 'angularx-qrcode';
import { PrintQrEMPage } from '../../print-qr-em/print-qr-em.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListadoEMPageRoutingModule,
    LoadingModule,
    QRCodeModule
  ],
  declarations: [ListadoEMPage, SearchComboComponent, PrintQrEMPage]
})
export class ListadoEMPageModule {}
