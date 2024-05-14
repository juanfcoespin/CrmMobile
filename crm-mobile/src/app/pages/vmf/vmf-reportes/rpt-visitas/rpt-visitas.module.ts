import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptVisitasPageRoutingModule } from './rpt-visitas-routing.module';

import { RptVisitasPage } from './rpt-visitas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptVisitasPageRoutingModule
  ],
  declarations: [RptVisitasPage]
})
export class RptVisitasPageModule {}
