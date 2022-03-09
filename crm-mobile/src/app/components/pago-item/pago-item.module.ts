import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { PagoItemComponent } from './pago-item.component';


@NgModule({
  declarations: [
    PagoItemComponent,
  ],
  imports: [
    IonicModule.forRoot(), 
  ],
  exports: [
    PagoItemComponent,
  ]
})
export class PagoItemModule { }