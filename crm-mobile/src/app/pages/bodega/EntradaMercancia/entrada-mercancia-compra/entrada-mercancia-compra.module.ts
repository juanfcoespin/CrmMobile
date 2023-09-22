import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EntradaMercanciaCompraPageRoutingModule } from './entrada-mercancia-compra-routing.module';

import { EntradaMercanciaCompraPage } from './entrada-mercancia-compra.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { LoadingModule } from 'src/app/components/loading/loading.module';
import { EscogerDocOrigenComponent } from '../escoger-doc-origen/escoger-doc-origen.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EntradaMercanciaCompraPageRoutingModule,
    LoadingModule
  ],
  declarations: [EntradaMercanciaCompraPage, EscogerDocOrigenComponent]
})
export class EntradaMercanciaCompraPageModule {}
