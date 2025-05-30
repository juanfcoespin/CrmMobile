import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MoverArticuloDePesajePageRoutingModule } from './mover-articulo-de-pesaje-routing.module';
import { MoverArticuloDePesajePage } from './mover-articulo-de-pesaje.page';
import { ServerNotificationComponent } from 'src/app/components/server-notification/server-notification.component';
import { ReadQrPage } from '../read-qr/read-qr.page';
import { LoadingComponent } from 'src/app/components/loading/loading.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MoverArticuloDePesajePageRoutingModule
  ],
  declarations: [MoverArticuloDePesajePage, ReadQrPage, ServerNotificationComponent, LoadingComponent]
})
export class MoverArticuloDePesajePageModule {}
