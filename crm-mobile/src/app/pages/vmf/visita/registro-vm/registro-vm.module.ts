import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistroVMPageRoutingModule } from './registro-vm-routing.module';

import { RegistroVMPage } from './registro-vm.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { FicheroComponent } from '../../componentes/fichero/fichero.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistroVMPageRoutingModule
  ],
  declarations: [RegistroVMPage, SearchComboComponent, FicheroComponent]
})
export class RegistroVMPageModule {}
