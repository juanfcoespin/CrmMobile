import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MoverArticuloPageRoutingModule } from './mover-articulo-routing.module';
import { MoverArticuloPage } from './mover-articulo.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { ReadQrPage } from '../read-qr/read-qr.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MoverArticuloPageRoutingModule,
  ],
  declarations: [MoverArticuloPage, ReadQrPage, SearchComboComponent]
})
export class MoverArticuloPageModule {}
