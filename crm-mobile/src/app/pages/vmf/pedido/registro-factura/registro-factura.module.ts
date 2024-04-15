import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistroFacturaPageRoutingModule } from './registro-factura-routing.module';

import { RegistroFacturaPage } from './registro-factura.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { LoadingComponent } from 'src/app/components/loading/loading.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistroFacturaPageRoutingModule
  ],
  declarations: [RegistroFacturaPage, SearchComboComponent, LoadingComponent]
})
export class RegistroFacturaPageModule {}
