import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ContenedorFicherosPage } from './contenedor-ficheros.page';

const routes: Routes = [
  {
    path: '',
    component: ContenedorFicherosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ContenedorFicherosPageRoutingModule {}
