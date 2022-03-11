import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReaccionesPageRoutingModule } from './reacciones-routing.module';

import { ReaccionesPage } from './reacciones.page';
import { BrowserModule } from '@angular/platform-browser';
import { DateComponent } from 'src/app/components/date/date.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    ReaccionesPageRoutingModule,
  ],
  declarations: [ReaccionesPage, DateComponent]
})
export class ReaccionesPageModule {}
