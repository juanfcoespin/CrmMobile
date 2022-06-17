import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-entrada-mercancia-compra',
  templateUrl: './entrada-mercancia-compra.page.html',
  styleUrls: ['./entrada-mercancia-compra.page.scss'],
})
export class EntradaMercanciaCompraPage implements OnInit {
  proveedores: any[]=[];

  constructor(private catalogService: CatalogServices) {
    this.setCatalogos();
  }

  ngOnInit() {
  }
  setCatalogos(){
    this.setCatalogoProveedores();
  }
  setCatalogoProveedores(){
    this.proveedores=this.catalogService.getCatalogByName('catalogProveedores');
    //como este catálogo se va a instanciar en el componente "SearchCombo" requiere una propiedad name
    if(this.proveedores){
      this.proveedores.forEach(proveedor=>{
        proveedor.name=proveedor.Nombre;
      });
    }
    console.log(this.proveedores);
  }
  onProveedorSelected(e){
    console.log(e);
  }

}
