import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { OrderPageRoutingModule } from './order-routing.module';
import { OrderPage } from './order.page';
import { ClientInfoModule } from 'src/app/components/client-info/client-info.module';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { ProductInfoComponent } from 'src/app/components/product-info/product-info.component';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrderPageRoutingModule,
    ClientInfoModule,
    LoadingModule
  ],
  declarations: [OrderPage, ProductInfoComponent, SearchComboComponent]
})
export class OrderPageModule {}
