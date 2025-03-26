import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProcesarPickingProduccionPageRoutingModule } from './procesar-picking-produccion-routing.module';

import { ProcesarPickingProduccionPage } from './procesar-picking-produccion.page';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { BuscaBodegaComponent } from 'src/app/components/busca-bodega/busca-bodega.component';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { ServerNotificationComponent } from 'src/app/components/server-notification/server-notification.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProcesarPickingProduccionPageRoutingModule,
    LoadingModule
  ],
  declarations: [ProcesarPickingProduccionPage, BuscaBodegaComponent, SearchComboComponent, ServerNotificationComponent]
})
export class ProcesarPickingProduccionPageModule {}
