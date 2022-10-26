import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProcesarPickingProduccionPageRoutingModule } from './procesar-picking-produccion-routing.module';

import { ProcesarPickingProduccionPage } from './procesar-picking-produccion.page';
import { LoadingModule } from 'src/app/components/loading/loading.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProcesarPickingProduccionPageRoutingModule,
    LoadingModule
  ],
  declarations: [ProcesarPickingProduccionPage]
})
export class ProcesarPickingProduccionPageModule {}
