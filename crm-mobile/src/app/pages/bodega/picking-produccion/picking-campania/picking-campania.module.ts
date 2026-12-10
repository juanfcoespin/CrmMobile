import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { PickingCampaniaPageRoutingModule } from './picking-campania-routing.module';
import { PickingCampaniaPage } from './picking-campania.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PickingCampaniaPageRoutingModule
  ],
  declarations: [PickingCampaniaPage]
})
export class PickingCampaniaPageModule {}
