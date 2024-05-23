import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, AngularDelegate } from '@ionic/angular';
import { utils } from 'protractor';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { HeaderServices } from 'src/app/services/headerServices';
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
  constructor(private catalogService:CatalogServices, public ac:AlertController,
     private route:Router, private headerService:HeaderServices) {
    super(ac);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='pedidosPorRepresentante' || catalogName=='distribuidores' || catalogName=='farmacias'){
        this.setCatalogos();
      }
    });
    this.headerService.onPageChanged().subscribe(urlPage=>{
      if(urlPage=='/tabs/registroFactura')
        this.clear();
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
  
  buscar(){
    this.buscarPress=true;
    this.cargandoPedidos=true;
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
    console.log("clear")
    this.buscarPress=false;
    this.current={};
    this.pedidosEncontrados=[];
  }
  editarPedido(pedido){
    PedidoServices.cachePedido=pedido;
    this.route.navigateByUrl('/tabs/pedido');
  }
}
