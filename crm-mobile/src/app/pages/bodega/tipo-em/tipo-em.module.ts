import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TipoEMPageRoutingModule } from './tipo-em-routing.module';

import { TipoEMPage } from './tipo-em.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TipoEMPageRoutingModule
  ],
  declarations: [TipoEMPage]
})
export class TipoEMPageModule {}
