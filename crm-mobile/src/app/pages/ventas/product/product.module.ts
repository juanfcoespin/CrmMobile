import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ProductPageRoutingModule } from './product-routing.module';
import { ProductPage } from './product.page';
import { ProductInfoComponent } from 'src/app/components/product-info/product-info.component';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProductPageRoutingModule,
  ],
  declarations: [ProductPage, ProductInfoComponent, SearchComboComponent]
})
export class ProductPageModule {}
