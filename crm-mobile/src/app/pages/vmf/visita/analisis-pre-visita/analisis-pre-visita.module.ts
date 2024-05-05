import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AnalisisPreVisitaPageRoutingModule } from './analisis-pre-visita-routing.module';

import { AnalisisPreVisitaPage } from './analisis-pre-visita.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AnalisisPreVisitaPageRoutingModule
  ],
  declarations: [AnalisisPreVisitaPage]
})
export class AnalisisPreVisitaPageModule {}
