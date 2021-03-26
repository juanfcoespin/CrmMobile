import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OrderReportPageRoutingModule } from './order-report-routing.module';

import { OrderReportPage } from './order-report.page';
import { SearchClientPage } from 'src/app/components/search-client/search-client.page';
import { ClientInfoComponent } from 'src/app/components/client-info/client-info.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderReportPageRoutingModule
  ],
  declarations: [OrderReportPage, SearchClientPage, ClientInfoComponent]
})
export class OrderReportPageModule {}
