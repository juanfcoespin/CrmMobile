import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CarteraPageRoutingModule } from './cartera-routing.module';
import { CarteraPage } from './cartera.page';
import { ClientInfoModule } from 'src/app/components/client-info/client-info.module';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { PagoItemModule } from 'src/app/components/pago-item/pago-item.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarteraPageRoutingModule,
    ClientInfoModule,
    PagoItemModule,
    LoadingModule
  ],
  declarations: [CarteraPage]
})
export class CarteraPageModule {}
