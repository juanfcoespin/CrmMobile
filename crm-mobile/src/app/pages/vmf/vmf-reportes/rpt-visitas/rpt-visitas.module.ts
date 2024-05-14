import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RptVisitasPageRoutingModule } from './rpt-visitas-routing.module';

import { RptVisitasPage } from './rpt-visitas.page';
import { LoadingComponent } from 'src/app/components/loading/loading.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RptVisitasPageRoutingModule
  ],
  declarations: [RptVisitasPage, LoadingComponent]
})
export class RptVisitasPageModule {}
