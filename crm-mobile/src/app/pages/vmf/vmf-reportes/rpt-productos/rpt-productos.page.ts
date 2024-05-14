import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-rpt-productos',
  templateUrl: './rpt-productos.page.html',
  styleUrls: ['./rpt-productos.page.scss'],
})
export class RptProductosPage implements OnInit {
  productos:any[]=[];
  constructor(private catalogService:CatalogServices) { 
    const inventario=this.catalogService.getCatalogByName('inventario');
    console.log(inventario);
    let tipoArticulos=[];
    inventario.forEach(i=>{
      if(!tipoArticulos.includes(i.tipoArticulo))
        tipoArticulos.push(i.tipoArticulo);
    });
    tipoArticulos.forEach(tp=>{
      this.productos.push(
        {
          tipoProducto: tp,
          productos: inventario.filter(i=>i.tipoArticulo==tp)
        }
      );
    });
    console.log(this.productos);
  }

  ngOnInit() {
  }

}
