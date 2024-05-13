import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ArrayUtils } from 'src/app/utils/arrayUtils';

@Component({
  selector: 'app-ficheros',
  templateUrl: './ficheros.page.html',
  styleUrls: ['./ficheros.page.scss'],
})
export class FicherosPage implements OnInit {
  tipoFichero: string;
  dataFichero: any[]=[];
  medicos: any[]=[];
  farmacias: any[]=[];
  unidadSeleccionada: any;
  constructor(private catalogService: CatalogServices) { 
    this.setCatalogos();
  }

  ngOnInit() {
  
  }
  setCatalogos(){
    this.medicos=this.catalogService.getCatalogByName('medicos');
    this.medicos.forEach(m=>m.name=m.medico);
    this.farmacias=this.catalogService.getCatalogByName('farmacias');
    this.farmacias.forEach(f=>f.name=f.farmacia);
  }

  onFicheroSelected(e){
    console.log(this.tipoFichero);
  }
}
