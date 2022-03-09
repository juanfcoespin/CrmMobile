import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ProductInfoComponent } from './product-info.component';

@NgModule({
  declarations: [
    ProductInfoComponent,
  ],
  imports: [
    CommonModule,
    IonicModule.forRoot(), 
  ],
  exports: [
    ProductInfoComponent,
  ]
})
export class ProductInfoModule { }