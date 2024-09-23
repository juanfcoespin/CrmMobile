import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { NotificationServices } from 'src/app/services/notificationServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { PedidoServices } from 'src/app/services/pedidoServices';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pedido',
  templateUrl: './pedido.page.html',
  styleUrls: ['./pedido.page.scss'],
})
export class PedidoPage extends BasePage implements OnInit {

  current:any={};
  distribuidores:any[]=[];
  farmacias:any[]=[];
  editando: boolean;
  editandoFactura: boolean;
  currentLinea:any={};
  currentFactura:any={};
  articulos:any[]=[];
  constructor(ac:AlertController, private catalogService:CatalogServices,public actionSheetController: ActionSheetController,
    private route: Router, public notificationService: NotificationServices, private headerService:HeaderServices) { 
    super(ac);
    this.setCatalogos();
    this.headerService.onPageChanged().subscribe(page=>{
      if(page='/tabs/pedido'){
        if(PedidoServices.cachePedido && PedidoServices.cachePedido.lineas){
          this.current = PedidoServices.cachePedido;
          console.log(this.current);
          PedidoServices.cachePedido = {};
          console.log(this.current);
        }
        if(PedidoServices.nuevoPedido){
          PedidoServices.nuevoPedido=false;
          this.encerarPantalla();
        }
      }
    });
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='articulosVenta' || catalogName=='distribuidores')
        this.setCatalogos();
    });
  }

  ngOnInit() {
  }

  setCatalogos() {
    this.distribuidores = this.catalogService.getCatalogByName('distribuidores');
    this.farmacias = this.getFarmaciasPedido();
    this.articulos = this.catalogService.getCatalogByName('articulosVenta');
  }
  getFarmaciasPedido(){
    var ms=[];
    let farmacias = this.catalogService.getCatalogByName('farmacias');
    farmacias.forEach(farmacia => {
        var item={id: farmacia.id,name: farmacia.farmacia};
        if(farmacia.ruc)
          item.name+=" ("+farmacia.ruc+")";
        ms.push(item);
    });
    return ms;
  }
  agregar(){
    this.editando=true;
    this.headerService.setViewBackButtonChange(false);
  }
  setSubtotal(){
    this.currentLinea.subtotal=this.currentLinea.cantidad*this.currentLinea.articulo.precio;;
    this.currentLinea.descuento=0;
    this.currentLinea.total=0;
    if(this.currentLinea.porcentajeDescuento)
      this.currentLinea.descuento = this.currentLinea.subtotal * this.currentLinea.porcentajeDescuento/100;
    if(this.currentLinea.descuento){
      this.currentLinea.total=this.currentLinea.subtotal-this.currentLinea.descuento
    }
    
  }
  setTotalPedido(){
    this.current.total=0;
    this.current.subtotal=0;
    this.current.descuento=0;
    this.current.lineas.forEach(linea => {
      this.current.subtotal+=linea.subtotal;
      this.current.descuento+=linea.descuento;
    });
    this.current.total=this.current.subtotal-this.current.descuento;

  }
  guardarArticulo(){
    if(this.articuloValido()){
      let linea = ObjectUtils.getObjectCopy(this.currentLinea);
      if(!this.current.lineas)
        this.current.lineas=[];
      if(!linea.id && !this.existeArticulo()){//nuevo
        linea.id = StringUtils.getUnicKey();
        this.current.lineas.push(linea);
      }else{ //actualizar
        var index=this.current.lineas.findIndex(l=>l.id==linea.id);
        this.current.lineas[index]=linea;
      }
      this.cancelar();
      this.setTotalPedido();
    }
  }
  articuloValido() {
    if(!this.currentLinea.articulo){
      this.show("Debe registrar un artículo!!");
      return false;
    }
    
    if(!this.currentLinea.cantidad){
      this.show("Debe registrar una cantidad!!");
      return false;
    }
    if(this.currentLinea.bonificacion && (this.currentLinea.bonificacion > this.currentLinea.cantidad)){
      this.show("La bonificación no puede ser mayor que la cantidad!!");
      return false;
    }
    return true;
  }
  existeArticulo() {
    if(!this.current.lineas)
      return false;
    for(let linea of this.current.lineas){
      if(linea.articulo.name == this.currentLinea.articulo.name){
        this.show("Este artículo ya se encuentra registrado, si desea puede actualizar la cantidad!!");
        return true;
      }
    } 
    return false;
  }
  cancelar(){
    this.editando=false;
    this.currentLinea={};
    this.headerService.setViewBackButtonChange(true);
  }
  edit(linea){
    this.currentLinea=linea;
    this.editando=true;

  }
  deseaBorrar(linea){
    this.opcionesBorrar(linea);
  }
  async opcionesBorrar(linea) {
    if(!linea)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          this.borrar(linea);
        }
      }, {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {}
      }]
    });
    await actionSheet.present();
  }
  borrar(linea){
    const index = this.current.lineas.findIndex(l=>l.id==linea.id);
    this.current.lineas.splice(index,1);
    this.setTotalPedido();
  }
  guardarFactura(){
    if(this.facturaValida()){
      let factura = ObjectUtils.getObjectCopy(this.currentFactura);
      if(!this.current.facturas)
        this.current.facturas=[];
      if(!factura.id){//nuevo
        factura.id = StringUtils.getUnicKey();
        this.current.facturas.push(factura);
      }else{ //actualizar
        var index=this.current.facturas.findIndex(f=>f.id==factura.id);
        this.current.facturas[index]=factura;
      }
      console.log(this.current);
      this.cancelarFactura();
    }
  }
  facturaValida(){
    if(!this.currentFactura.fecha){
      this.show("Debe registrar la fecha!!");
      return false;
    }
    if(this.currentFactura.fecha<this.current.fechaPedido){
      this.show("La fecha de la factura no puede ser menor que la del pedido!!");
      return false;
    }
    if(!this.currentFactura.numFactura && !this.currentFactura.numPedido){
      this.show("Debe registrar el número de Factura ó pedido!!");
      return false;
    }
    if(!this.currentFactura.valor){
      this.show("Debe el valor de la factura!!");
      return false;
    }
    return true;
  }
  cancelarFactura(){
    this.editandoFactura=false;
    this.currentFactura={};
    this.headerService.setViewBackButtonChange(true);
  }
  editFactura(factura){
    this.currentFactura=factura;
    this.editandoFactura=true;

  }
  deseaBorrarFactura(factura){
    this.opcionesBorrarFactura(factura);
  }
  async opcionesBorrarFactura(factura) {
    if(!factura)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          this.borrarFactura(factura);
        }
      }, {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {}
      }]
    });
    await actionSheet.present();
  }
  borrarFactura(factura){
    const index = this.current.facturas.findIndex(f=>f.id==factura.id);
    this.current.facturas.splice(index,1);
  }
  agregarFactura(){
    this.editandoFactura=true;
    this.headerService.setViewBackButtonChange(false);
  }

  //En caché
  guardar(){
    console.log(this.current);
    const visitador = this.catalogService.getCatalogByName('infoVisitador');
    console.log(visitador);
    this.current.idRepresentante = visitador.id; 
    if(this.valid()){
      if(!this.current.key)
        this.current.key = StringUtils.getUnicKey();
      
      console.log(this.current);
      this.notificationService.saveItemOnCache(this.current,'pedidos');
      this.show("Se ha Guardado el pedido exitosamente. Recuerde Sincronizarla para que se registre en planta central!!");
      this.encerarPantalla();
      this.route.navigateByUrl('tabs/home');
    }
  }
  encerarPantalla(){
    this.current={};
    this.currentLinea={};
    this.currentFactura={};
  }
  valid(){
    
    if(!this.current.idRepresentante){
      this.show("No se ha registrado en representante responsable de este pedido, sincronice el catálogo (Información del Visitador) y vuelva a intentar")
      return false;
    }
    if(!this.current.distribuidor){
      this.show("Debe registrar el distribuidor!!")
      return false;
    }
    if(!this.current.farmacia){
      this.show("Debe registrar la farmacia!!")
      return false;
    }
    if(!this.current.fechaPedido){
      this.show("Debe registrar la fecha del pedido!!")
      return false;
    }
    if(!this.current.lineas || this.current.lineas.lenght==0){
      this.show("Debe registrar los productos del pedido!!")
      return false;
    }
    return true;
  }
}
