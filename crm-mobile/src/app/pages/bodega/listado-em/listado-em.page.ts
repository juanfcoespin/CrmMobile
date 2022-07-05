import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-listado-em',
  templateUrl: './listado-em.page.html',
  styleUrls: ['./listado-em.page.scss'],
})
export class ListadoEMPage extends BasePage implements OnInit {
  proveedores: any[]=[];
  entradas: any[]=[];
  cargandoEM: boolean=false;
  constructor(ac:AlertController, private catalogService: CatalogServices, private bodegaService: BodegaServices) {
    super(ac);
    this.setCatalog();
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogProveedoresEM'){
        this.setCatalog();
        console.log("Actualizado Proveedores");
      }
    });
  }

  ngOnInit() {
  }
  setCatalog(){
    this.proveedores=this.catalogService.getCatalogByName('catalogProveedoresEM');
    console.log(this.proveedores);
  }
  onProveedorSelected(e, searchProveedores){
    this.entradas=[];
    console.log(e);
    if(e && e.Codigo){
      this.cargandoEM=true;
      this.bodegaService.getEMByProveedor(e.Codigo).subscribe(me=>{
        this.cargandoEM=false;
        if(me && me.Error){
          this.show(me.Error);
          return;
        }
        this.entradas=me.EntradasMercancia;
        console.log(this.entradas);
      },error=>{
        this.cargandoEM=false;
        if(error && error.message)
            this.show(error.message);
          else
            this.show('Error al traer las Entradas de Mercancía');
      })
    }
  }
}
