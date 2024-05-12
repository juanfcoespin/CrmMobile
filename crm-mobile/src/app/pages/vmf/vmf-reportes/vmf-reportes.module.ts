import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { VmfReportesPageRoutingModule } from './vmf-reportes-routing.module';
import { VmfReportesPage } from './vmf-reportes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VmfReportesPageRoutingModule
  ],
  declarations: [VmfReportesPage]
})
export class VmfReportesPageModule {}
