import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SyncCatalogsPage } from './sync-catalogs.page';

@NgModule({
  declarations: [SyncCatalogsPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
  exports: [SyncCatalogsPage]
})
export class SyncCatalogsPageModule {}
