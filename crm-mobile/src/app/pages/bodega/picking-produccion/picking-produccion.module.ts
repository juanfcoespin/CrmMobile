import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PickingProduccionPageRoutingModule } from './picking-produccion-routing.module';

import { PickingProduccionPage } from './picking-produccion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PickingProduccionPageRoutingModule
  ],
  declarations: [PickingProduccionPage]
})
export class PickingProduccionPageModule {}
