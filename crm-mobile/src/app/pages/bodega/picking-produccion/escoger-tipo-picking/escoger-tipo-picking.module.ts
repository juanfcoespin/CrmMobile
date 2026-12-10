import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { EscogerTipoPickingPageRoutingModule } from './escoger-tipo-picking-routing.module';
import { EscogerTipoPickingPage } from './escoger-tipo-picking.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EscogerTipoPickingPageRoutingModule
  ],
  declarations: [EscogerTipoPickingPage]
})
export class EscogerTipoPickingPageModule {}
