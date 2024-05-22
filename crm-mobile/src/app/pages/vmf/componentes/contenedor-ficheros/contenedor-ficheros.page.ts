import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-contenedor-ficheros',
  templateUrl: './contenedor-ficheros.page.html',
  styleUrls: ['./contenedor-ficheros.page.scss'],
})
export class ContenedorFicherosPage implements OnInit {
  @Input()
  data: any[]=[]; //el arreglo debe tener un miembro name sino da error
  @Input()
  tipoUnidad:string;
  constructor() { }

  ngOnInit() {
  }

}
