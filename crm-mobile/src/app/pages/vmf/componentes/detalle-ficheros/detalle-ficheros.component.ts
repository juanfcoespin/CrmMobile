import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-detalle-ficheros',
  templateUrl: './detalle-ficheros.component.html',
  styleUrls: ['./detalle-ficheros.component.scss'],
})
export class DetalleFicherosComponent implements OnInit {
  @Input()
  data: any[]=[]; //el arreglo debe tener un miembro name sino da error
  @Input()
  tipoUnidad:string;

  constructor() { }

  ngOnInit() {}

}
