import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { VmfReportesPageRoutingModule } from './vmf-reportes-routing.module';
import { VmfReportesPage } from './vmf-reportes.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { DateComponent } from 'src/app/components/date/date.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VmfReportesPageRoutingModule
  ],
  declarations: [VmfReportesPage, SearchComboComponent, DateComponent]
})
export class VmfReportesPageModule {}
