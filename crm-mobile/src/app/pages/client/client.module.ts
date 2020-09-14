import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ClientPageRoutingModule } from './client-routing.module';
import { ClientPage } from './client.page';
import { MenuItemComponent } from 'src/app/components/menu-item/menu-item.component';
import { ClientInfoComponent } from 'src/app/components/client-info/client-info.component';
import { LoadingComponent } from 'src/app/components/loading/loading.component';
import { ShowMoreComponent } from 'src/app/components/show-more/show-more.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ClientPageRoutingModule
  ],
  declarations: [ClientPage, MenuItemComponent,ShowMoreComponent, ClientInfoComponent, LoadingComponent]
})
export class ClientPageModule {}
