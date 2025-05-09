import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReadQrPageRoutingModule } from './read-qr-routing.module';

import { ReadQrPage } from './read-qr.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReadQrPageRoutingModule
  ],
  declarations: [ReadQrPage, SearchComboComponent]
})
export class ReadQrPageModule {}
