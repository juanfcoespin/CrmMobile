import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistroEMPageRoutingModule } from './registro-em-routing.module';

import { RegistroEMPage } from './registro-em.page';
import { DateComponent } from 'src/app/components/date/date.component';
import { PrintQrEMPage } from '../../print-qr-em/print-qr-em.page';
import { QRCodeModule } from 'angularx-qrcode';
import { ReadQRComponent } from 'src/app/components/read-qr/read-qr.component';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistroEMPageRoutingModule,
    QRCodeModule,
  ],
  declarations: [RegistroEMPage, DateComponent, PrintQrEMPage,SearchComboComponent, ReadQRComponent]
})
export class RegistroEMPageModule {}
