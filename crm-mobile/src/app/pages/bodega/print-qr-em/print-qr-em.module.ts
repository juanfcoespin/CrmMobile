import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrintQrEMPageRoutingModule } from './print-qr-em-routing.module';

import { PrintQrEMPage } from './print-qr-em.page';
import { QRCodeModule } from 'angularx-qrcode';
import { NgxPrintModule } from 'ngx-print';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintQrEMPageRoutingModule,
    QRCodeModule,
    NgxPrintModule,
  ],
  declarations: [PrintQrEMPage]
})
export class PrintQrEMPageModule {}
