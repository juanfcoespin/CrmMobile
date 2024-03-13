import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistroVMPageRoutingModule } from './registro-vm-routing.module';

import { RegistroVMPage } from './registro-vm.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistroVMPageRoutingModule
  ],
  declarations: [RegistroVMPage]
})
export class RegistroVMPageModule {}
