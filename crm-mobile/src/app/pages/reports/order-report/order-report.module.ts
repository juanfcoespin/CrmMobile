import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { OrderReportPageRoutingModule } from './order-report-routing.module';
import { OrderReportPage } from './order-report.page';
import { ClientInfoModule } from 'src/app/components/client-info/client-info.module';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderReportPageRoutingModule,
    ClientInfoModule,
  ],
  declarations: [OrderReportPage, SearchComboComponent]
})
export class OrderReportPageModule {}
