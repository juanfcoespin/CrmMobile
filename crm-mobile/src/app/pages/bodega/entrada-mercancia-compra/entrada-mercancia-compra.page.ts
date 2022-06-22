import { Component, OnInit } from '@angular/core';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-entrada-mercancia-compra',
  templateUrl: './entrada-mercancia-compra.page.html',
  styleUrls: ['./entrada-mercancia-compra.page.scss'],
})
export class EntradaMercanciaCompraPage implements OnInit {
  proveedores: any[]=[];

  constructor(private catalogService: CatalogServices, private bodegaService: BodegaServices) {
    this.setCatalogos();
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogProveedores'){
        this.setCatalogoProveedores();
        console.log("Actualizado Proveedores");
      }
    });
  }

  ngOnInit() {
    console.log('Entro EM!!')
  }
  setCatalogos(){
    this.setCatalogoProveedores();
  }
  setCatalogoProveedores(){
    this.proveedores=this.catalogService.getCatalogByName('catalogProveedores');
    if(this.proveedores){
      this.proveedores.forEach(proveedor=>{
        proveedor.name=(proveedor.Ruc)?proveedor.Nombre+' ('+proveedor.Ruc+')':proveedor.Nombre;
      });
    }
    console.log(this.proveedores);
  }
  //como este catálogo se va a instanciar en el componente "SearchCombo" requiere una propiedad name
  setNameAtributeOnProveedores(proveedores){
    
  }
  onProveedorSelected(proveedor){
    console.log(proveedor);
    if(proveedor && proveedor.Codigo){
      this.bodegaService.getPedidosByProveedor(proveedor.Codigo).subscribe(pedidos=>{
        console.log(pedidos);
      });
    }
    
  }

}
