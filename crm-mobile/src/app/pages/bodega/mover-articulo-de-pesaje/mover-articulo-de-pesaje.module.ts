import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MoverArticuloDePesajePageRoutingModule } from './mover-articulo-de-pesaje-routing.module';

import { MoverArticuloDePesajePage } from './mover-articulo-de-pesaje.page';
import { ReadQRComponent } from 'src/app/components/read-qr/read-qr.component';
import { ServerNotificationComponent } from 'src/app/components/server-notification/server-notification.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MoverArticuloDePesajePageRoutingModule
  ],
  declarations: [MoverArticuloDePesajePage, ReadQRComponent, ServerNotificationComponent]
})
export class MoverArticuloDePesajePageModule {}
