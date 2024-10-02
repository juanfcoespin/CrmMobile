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
  cadenaFarmacias: any[]=[];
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
    //filtros comunes:
    if(this.filtro.ciudad){
      this.result=this.result.filter(m=>m.ciudad==this.filtro.ciudad.name);
    }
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
    if(this.filtro.farmacia){
      this.result=this.result.filter(f=>f.id==this.filtro.farmacia.id);
    }
    if(this.filtro.cadena){
      this.result=this.result.filter(f=>f.tipoFarmacia==this.filtro.cadena.name);
    }
  }
  setCatalogos(){
    this.medicos=this.catalogService.getCatalogByName('medicos');
    
    this.especialidades=this.catalogService.getCatalogByName('especialidades');
    this.medicos.forEach(m=>m.name=m.medico);
    console.log(this.medicos);
    this.farmacias=this.catalogService.getCatalogByName('farmacias');
    this.setCadenaFarmacias();
    this.farmacias.forEach(f=>f.name=f.farmacia);
    console.log(this.farmacias);
    this.setCiudad();
  }
  setCadenaFarmacias(){
    this.cadenaFarmacias=[];
    if(this.farmacias){
      this.farmacias.forEach(f=>{
        if(!this.cadenaFarmacias.some(c=>c.name==f.tipoFarmacia))
          this.cadenaFarmacias.push({name: f.tipoFarmacia});
      });
    }
  }
  setCiudad(){
    this.ciudades=[];
    if(this.medicos){
      this.medicos.forEach(m=>{
        if(!this.ciudades.some(c=>c.name==m.ciudad))
          this.ciudades.push({name: m.ciudad});
      });
    }
    if(this.farmacias){
      this.farmacias.forEach(f=>{
        if(!this.ciudades.some(c=>c.name==f.ciudad))
          this.ciudades.push({name: f.ciudad});
      });
    }
  }
  onFicheroSelected(e){
    console.log(this.tipoFichero);
  }
}
