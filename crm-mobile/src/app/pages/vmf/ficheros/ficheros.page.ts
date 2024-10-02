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
  especialidades: any[]=[];
  ciudades: any[]=[];
  result: any[]=[];
  farmacias: any[]=[];
  unidadSeleccionada: any;
  filtro:any={};
  constructor(private catalogService: CatalogServices) { 
    this.setCatalogos();
  }

  ngOnInit() {
  
  }
  buscar(){
    if(this.tipoFichero=='medico')
      this.buscarMedico();
    if(this.tipoFichero=='farmacia')
      this.buscarFarmacia();
    console.log(this.filtro);
  }
  buscarMedico(){
    this.result=this.medicos;
    if(this.filtro.medico){
      this.result=this.result.filter(m=>m.id==this.filtro.medico.id);
    }
    if(this.filtro.especialidad){
      this.result=this.result.filter(m=>m.especialidad_id==this.filtro.especialidad.id);
    }
  }
  buscarFarmacia(){
    this.result=this.farmacias;
  }
  setCatalogos(){
    this.medicos=this.catalogService.getCatalogByName('medicos');
    this.setCiudad();
    this.especialidades=this.catalogService.getCatalogByName('especialidades');
    this.medicos.forEach(m=>m.name=m.medico);
    console.log(this.medicos);
    this.farmacias=this.catalogService.getCatalogByName('farmacias');
    this.farmacias.forEach(f=>f.name=f.farmacia);
    console.log(this.farmacias);
  }
  setCiudad(){
    this.ciudades=[];
    if(this.medicos){
      this.medicos.forEach(m=>{
        if(!this.ciudades.includes(m.ciudad))
          this.ciudades.push(m.ciudad);
      });
    }
    if(this.farmacias){
      this.farmacias.forEach(f=>{
        if(!this.ciudades.includes(f.ciudad))
          this.ciudades.push(f.ciudad);
      });
    }
    console.log(this.ciudades);
  }
  onFicheroSelected(e){
    console.log(this.tipoFichero);
  }
}
