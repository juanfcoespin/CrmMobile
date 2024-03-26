import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PedidoPageRoutingModule } from './pedido-routing.module';

import { PedidoPage } from './pedido.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { DateComponent } from 'src/app/components/date/date.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PedidoPageRoutingModule
  ],
  declarations: [PedidoPage, SearchComboComponent, DateComponent]
})
export class PedidoPageModule {}
