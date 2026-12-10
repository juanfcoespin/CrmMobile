import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ProcesarPickingCampaniaPageRoutingModule } from './procesar-picking-campania-routing.module';
import { ProcesarPickingCampaniaPage } from './procesar-picking-campania.page';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { ServerNotificationComponent } from 'src/app/components/server-notification/server-notification.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProcesarPickingCampaniaPageRoutingModule,
    LoadingModule
  ],
  declarations: [ProcesarPickingCampaniaPage, ServerNotificationComponent]
})
export class ProcesarPickingCampaniaPageModule {}
