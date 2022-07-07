import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrinterPageRoutingModule } from './printer-routing.module';

import { PrinterPage } from './printer.page';
import { SafePipe } from 'src/app/pipes/safePipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrinterPageRoutingModule
  ],
  declarations: [PrinterPage, SafePipe]
})
export class PrinterPageModule {}
