import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ContenedorFicherosPageRoutingModule } from './contenedor-ficheros-routing.module';
import { ContenedorFicherosPage } from './contenedor-ficheros.page';
import { FicheroComponent } from '../fichero/fichero.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ContenedorFicherosPageRoutingModule
  ],
  declarations: [ContenedorFicherosPage, FicheroComponent]
})
export class ContenedorFicherosPageModule {}
