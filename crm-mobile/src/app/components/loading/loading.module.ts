import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { LoadingComponent } from './loading.component';

@NgModule({
  declarations: [
    LoadingComponent,
  ],
  imports: [
    IonicModule.forRoot(), 
  ],
  exports: [
    LoadingComponent,
  ]
})
export class LoadingModule { }