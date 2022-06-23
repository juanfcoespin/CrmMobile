import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistroEMPageRoutingModule } from './registro-em-routing.module';

import { RegistroEMPage } from './registro-em.page';
import { DateComponent } from 'src/app/components/date/date.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistroEMPageRoutingModule
  ],
  declarations: [RegistroEMPage, DateComponent]
})
export class RegistroEMPageModule {}
