import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { PagoPageRoutingModule } from './pago-routing.module';
import { PagoPage } from './pago.page';
import { PagoItemModule } from 'src/app/components/pago-item/pago-item.module';
import { DateComponent } from 'src/app/components/date/date.component';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PagoPageRoutingModule,
    ReactiveFormsModule,
    PagoItemModule
  ],
  declarations: [PagoPage, DateComponent, SearchComboComponent]
})
export class PagoPageModule {}
