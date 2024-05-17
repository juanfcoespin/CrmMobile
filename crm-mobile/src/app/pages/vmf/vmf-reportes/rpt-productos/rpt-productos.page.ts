import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-rpt-productos',
  templateUrl: './rpt-productos.page.html',
  styleUrls: ['./rpt-productos.page.scss'],
})
export class RptProductosPage extends BasePage implements OnInit {
  productos:any[]=[];
  loadingMsg: string;
  procesando:boolean;
  constructor(ac:AlertController, private catalogService:CatalogServices, private hs:HeaderServices) {
    super(ac);
    this.hs.onPageChanged().subscribe(urlPage=>{
      if(urlPage=='/tabs/rptProductos')
        this.cartgarReporte();
    }); 
    this.catalogService.onSyncMessage().subscribe(msg=>{
      this.loadingMsg=msg;
    });
    
  }
  ngOnInit() {}
  async cartgarReporte(){
    this.procesando=true;
    const catalogName= 'inventario';
    let call = this.catalogService.onCacheCatalogUpdated().subscribe(me=>{
      if(me==catalogName){
        call.unsubscribe();
        this.procesando=false;
        const inventario = this.catalogService.getCatalogByName(catalogName);
        console.log(inventario);
        this.mapInventario(inventario);
      }
    });
    this.catalogService.syncOneCatalog(catalogName);
    this.procesando=true;
  }
  mapInventario(inventario){
    let tipoArticulos=[];
    this.productos=[];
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
  }
}
