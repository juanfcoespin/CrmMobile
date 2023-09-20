import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EscogerTipoEMPageRoutingModule } from './escoger-tipo-em-routing.module';

import { EscogerTipoEMPage } from './escoger-tipo-em.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EscogerTipoEMPageRoutingModule
  ],
  declarations: [EscogerTipoEMPage]
})
export class EscogerTipoEMPageModule {}
