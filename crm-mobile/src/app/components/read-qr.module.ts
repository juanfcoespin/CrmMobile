import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { ReadQRComponent } from 'src/app/components/read-qr/read-qr.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,

  ],
  declarations: [ReadQRComponent, SearchComboComponent],
  exports: [ReadQRComponent]
})
export class ReadQrModule {}
