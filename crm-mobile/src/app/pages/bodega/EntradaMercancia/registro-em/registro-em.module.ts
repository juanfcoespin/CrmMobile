import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistroEMPageRoutingModule } from './registro-em-routing.module';

import { RegistroEMPage } from './registro-em.page';
import { DateComponent } from 'src/app/components/date/date.component';
import { PrintQrEMPage } from '../../print-qr-em/print-qr-em.page';
import { QRCodeModule } from 'angularx-qrcode';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { ReadQrPage } from '../../read-qr/read-qr.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistroEMPageRoutingModule,
    QRCodeModule,
  ],
  declarations: [RegistroEMPage, DateComponent, PrintQrEMPage,SearchComboComponent, ReadQrPage]
})
export class RegistroEMPageModule {}
