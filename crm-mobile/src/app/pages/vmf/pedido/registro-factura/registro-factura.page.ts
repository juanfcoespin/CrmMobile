import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, AngularDelegate } from '@ionic/angular';
import { utils } from 'protractor';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { PedidoServices } from 'src/app/services/pedidoServices';

@Component({
  selector: 'app-registro-factura',
  templateUrl: './registro-factura.page.html',
  styleUrls: ['./registro-factura.page.scss'],
})
export class RegistroFacturaPage extends BasePage implements OnInit {

  current:any={};
  distribuidores:any[]=[];
  farmacias:any[]=[];
  pedidos:any[]=[];
  pedidosEncontrados:any[]=[];
  cargandoPedidos:boolean;
  buscarPress:boolean;
  constructor(private catalogService:CatalogServices, public ac:AlertController, private route:Router) {
    super(ac);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='pedidosPorRepresentante' || catalogName=='distribuidores' || catalogName=='farmacias'){
        this.setCatalogos();
      }
    });
  }
  ngOnInit() {
    this.setCatalogos();  
  }
  setCatalogos(){
    this.distribuidores=this.catalogService.getCatalogByName('distribuidores');
    this.farmacias=this.catalogService.getCatalogByName('farmacias');
    this.farmacias.forEach(f=>f.name=f.farmacia);
    this.pedidos=this.catalogService.getCatalogByName('pedidosPorRepresentante');
    console.log(this.pedidos);
  }
  setCatalogosBK(){
    this.distribuidores=[];
    this.farmacias=[];
    this.pedidos=[];
    //distribuidores y farmacias que tienen pedidos
    this.pedidos=this.catalogService.getCatalogByName('pedidosPorRepresentante');
    console.log(this.pedidos);
    const distribuidores=this.catalogService.getCatalogByName('distribuidores');
    console.log(distribuidores);
    const farmacias=this.catalogService.getCatalogByName('farmacias');
    let distribuidoresConPedidos=[];
    let farmaciasConPedidos=[];
    this.pedidos.forEach(pedido=>{
      if(!distribuidoresConPedidos.includes(pedido.distribuidor_id))
        distribuidoresConPedidos.push(pedido.distribuidor_id);
      if(!farmaciasConPedidos.includes(pedido.farmacia_id))
      farmaciasConPedidos.push(pedido.farmacia_id);
    });
    distribuidores.forEach(distribuidor=>{
      distribuidoresConPedidos.forEach(dp=>{
        if(distribuidor.id==dp)
          this.distribuidores.push(distribuidor);
      });
    });
    farmacias.forEach(farmacia=>{
      farmaciasConPedidos.forEach(fp=>{
        if(farmacia.id==fp)
          this.farmacias.push({name:farmacia.farmacia, id: farmacia.id});
      });
    });
  }
  buscar(){
    this.buscarPress=true;
    this.cargandoPedidos=true;
    this.clear();
    let porDistribuidor=false;
    let porFarmacia = false;
    console.log(this.current);
    if(this.current.distribuidor)
      porDistribuidor=true;
    if(this.current.farmacia)
      porFarmacia=true;
    if(!porDistribuidor && !porFarmacia){
      this.show('Debe seleccionar el distribuidor o la farmacia para encontrar el pedido!!');
      this.cargandoPedidos=false;
      return;
    }
    //llena los pedidos correspondiente a la búsqueda
    if(porDistribuidor && porFarmacia){
      this.pedidosEncontrados=this.pedidos.filter(p=>p.distribuidor_id==this.current.distribuidor.id && p.farmacia_id==this.current.farmacia.id);
      this.cargandoPedidos=false;
      return;  
    }
    if(porDistribuidor){
      this.pedidosEncontrados=this.pedidos.filter(p=>p.distribuidor_id==this.current.distribuidor.id);
      console.log(this.pedidosEncontrados);
      this.cargandoPedidos=false;
      return;  
    }
    if(porFarmacia){
      this.pedidosEncontrados=this.pedidos.filter(p=>p.farmacia_id==this.current.farmacia.id);
      this.cargandoPedidos=false;
      return;  
    }
  }
  clear(){
    this.pedidosEncontrados=[];
  }
  editarPedido(pedido){
    PedidoServices.cachePedido=pedido;
    this.route.navigateByUrl('/tabs/pedido');
  }
}
