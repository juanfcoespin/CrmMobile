import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { VmfReportesPageRoutingModule } from './vmf-reportes-routing.module';
import { VmfReportesPage } from './vmf-reportes.page';
import { ProgressKpiComponent } from 'src/app/components/progress-kpi/progress-kpi.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VmfReportesPageRoutingModule
  ],
  declarations: [VmfReportesPage, ProgressKpiComponent]
})
export class VmfReportesPageModule {}
