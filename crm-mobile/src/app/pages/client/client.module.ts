import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ClientPageRoutingModule } from './client-routing.module';
import { ClientPage } from './client.page';
import { MenuItemComponent } from 'src/app/components/menu-item/menu-item.component';
import { ClientInfoModule } from 'src/app/components/client-info/client-info.module';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ClientPageRoutingModule,
    ClientInfoModule,
    LoadingModule,
  ],
  declarations: [ClientPage, MenuItemComponent, SearchComboComponent]
})
export class ClientPageModule {}
