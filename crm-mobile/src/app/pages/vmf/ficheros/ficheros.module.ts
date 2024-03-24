import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FicherosPageRoutingModule } from './ficheros-routing.module';

import { FicherosPage } from './ficheros.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FicherosPageRoutingModule
  ],
  declarations: [FicherosPage]
})
export class FicherosPageModule {}
