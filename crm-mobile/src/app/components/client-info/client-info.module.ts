import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ClientInfoComponent } from './client-info.component';

@NgModule({
  declarations: [
    ClientInfoComponent,
  ],
  imports: [
    IonicModule.forRoot(), 
  ],
  exports: [
    ClientInfoComponent,
  ]
})
export class ClientInfoModule { }