import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LoginPageRoutingModule } from './login-routing.module';

import { LoginPage } from './login.page';
import { LoadingComponent } from 'src/app/components/loading/loading.component';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginPageRoutingModule,
    LoadingModule
  ],
  declarations: [LoginPage]
})
export class LoginPageModule {}
