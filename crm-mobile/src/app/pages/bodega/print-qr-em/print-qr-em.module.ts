import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { PrintQrEMPageRoutingModule } from './print-qr-em-routing.module';
import { PrintQrEMPage } from './print-qr-em.page';
import { QRCodeModule } from 'angularx-qrcode';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { LoadingComponent } from 'src/app/components/loading/loading.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintQrEMPageRoutingModule,
    QRCodeModule,
  ],
  declarations: [PrintQrEMPage]
})
export class PrintQrEMPageModule {}
