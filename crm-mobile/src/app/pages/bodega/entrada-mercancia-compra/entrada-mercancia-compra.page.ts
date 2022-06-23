import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-entrada-mercancia-compra',
  templateUrl: './entrada-mercancia-compra.page.html',
  styleUrls: ['./entrada-mercancia-compra.page.scss'],
})
export class EntradaMercanciaCompraPage extends BasePage implements OnInit {
  proveedores: any[]=[];
  cargandoPedidos: boolean=false;
  pedidos: any[]=[];
  constructor(ac:AlertController, private catalogService: CatalogServices, 
      private bodegaService: BodegaServices, private router: Router) {
    super(ac);
    this.setCatalogos();
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogProveedores'){
        this.setCatalogoProveedores();
        console.log("Actualizado Proveedores");
      }
    });
  }

  ngOnInit() {}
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
  }
  //como este catálogo se va a instanciar en el componente "SearchCombo" requiere una propiedad name
  setNameAtributeOnProveedores(proveedores){
    
  }
  onProveedorSelected(proveedor){
    this.pedidos=[];
    if(proveedor && proveedor.Codigo){
      this.cargandoPedidos=true;
      this.bodegaService.getPedidosByProveedor(proveedor.Codigo).subscribe(me=>{
        this.cargandoPedidos=false;
        if(me.error){
          this.show(me.error);
          return;
        }
        this.pedidos=me.Pedidos;
        this.pedidos.forEach(p=>p.proveedor=proveedor.name); //se asiga el proveedor al pedido para la pantalla de registro
      });
    }
    
  }
  ingresarMercancia(pedido){
    BodegaServices.currentPedido=pedido;
    this.router.navigateByUrl('tabs/registroEm');
  }
}
