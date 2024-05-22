import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-fichero',
  templateUrl: './fichero.component.html',
  styleUrls: ['./fichero.component.scss'],
})
export class FicheroComponent implements OnInit {
  @Input()
  detalleUnidad: any={};
  @Input()
  tipoUnidad:string;
  constructor() { }

  ngOnInit() {}

}
