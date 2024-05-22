import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FicherosPageRoutingModule } from './ficheros-routing.module';

import { FicherosPage } from './ficheros.page';
import { SearchComboComponent } from 'src/app/components/search-combo/search-combo.component';
import { ContenedorFicherosPage } from '../componentes/contenedor-ficheros/contenedor-ficheros.page';
import { FicheroComponent } from '../componentes/fichero/fichero.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FicherosPageRoutingModule
  ],
  declarations: [FicherosPage, SearchComboComponent, ContenedorFicherosPage, FicheroComponent]
})
export class FicherosPageModule {}
