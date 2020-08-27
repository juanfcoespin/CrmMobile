import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CarteraPageRoutingModule } from './cartera-routing.module';

import { CarteraPage } from './cartera.page';
import { LoadingComponent } from 'src/app/components/loading/loading.component';
import { ClientInfoComponent } from 'src/app/components/client-info/client-info.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarteraPageRoutingModule
  ],
  declarations: [CarteraPage, LoadingComponent, ClientInfoComponent]
})
export class CarteraPageModule {}
