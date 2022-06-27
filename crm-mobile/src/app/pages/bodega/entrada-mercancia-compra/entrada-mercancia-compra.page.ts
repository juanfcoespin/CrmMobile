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
  currentProveedor:any;
  searchProveedor: any; //es el control de la vista que busca los proveedores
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
    this.bodegaService.onEntradaMercanciaCompraSaved().subscribe(tieneCantidadesPendientes=>{
      if(tieneCantidadesPendientes){
        this.onProveedorSelected(this.currentProveedor);//para que se actualicen las cantidades pendientes
      }else{
        if(this.searchProveedor)
          this.searchProveedor.showAll();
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
  onProveedorSelected(proveedor, searchProveedor=null){
    if(searchProveedor && !this.searchProveedor)
      this.searchProveedor=searchProveedor;
    this.currentProveedor=proveedor;
    this.pedidos=[];
    if(proveedor && proveedor.Codigo){
      this.getPedidos(proveedor)
    }
  }
  getPedidos(proveedor){
    this.cargandoPedidos=true;
    this.bodegaService.getPedidosByProveedor(proveedor.Codigo).subscribe(me=>{
      this.cargandoPedidos=false;
      if(me.error){
        this.show(me.error);
        return;
      }
      this.pedidos=me.Pedidos;
      this.pedidos.forEach(p=>p.proveedor=proveedor.name); //se asiga el proveedor al pedido para la pantalla de registro
    },
      error=>{
        this.cargandoPedidos=false;
        console.log(error);
        this.show('Se produjo un error de conexión, al traer los pedidos');
      }
    );
  }
  ingresarMercancia(pedido){
    BodegaServices.currentPedido=pedido;
    console.log(pedido);
    this.router.navigateByUrl('tabs/registroEm');
  }
}
