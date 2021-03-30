import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ClientPageRoutingModule } from './client-routing.module';
import { ClientPage } from './client.page';
import { MenuItemComponent } from 'src/app/components/menu-item/menu-item.component';
import { ClientInfoComponent } from 'src/app/components/client-info/client-info.component';
import { LoadingComponent } from 'src/app/components/loading/loading.component';
import { SearchClientPage } from 'src/app/components/search-client/search-client.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ClientPageRoutingModule
  ],
  declarations: [ClientPage, MenuItemComponent, ClientInfoComponent, LoadingComponent, SearchClientPage]
})
export class ClientPageModule {}
