import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { NotificationServices } from 'src/app/services/notificationServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { PedidoServices } from 'src/app/services/pedidoServices';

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
  currentLinea:any={};
  articulos:any[]=[];
  constructor(ac:AlertController, private catalogService:CatalogServices,public actionSheetController: ActionSheetController,
     public notificationService: NotificationServices, private headerService:HeaderServices) { 
    super(ac);
    this.setCatalogos();
    this.headerService.onPageChanged().subscribe(page=>{
      if(page='/tabs/pedido'){
        if(PedidoServices.cachePedido && PedidoServices.cachePedido.lineas){
          this.current = PedidoServices.cachePedido;
          PedidoServices.cachePedido = {};
          console.log(this.current);
        }
      }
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
      if(farmacia.tipoFarmacia == 'Independiente' || farmacia.tipoFarmacia == 'Distribuidor')
        ms.push({
          id: farmacia.id,
          name: farmacia.farmacia
        });
    });
    return ms;
  }
  agregar(){
    this.editando=true;
  }
  setSubtotal(){
    //toFixed(2);
    this.currentLinea.subtotal=this.currentLinea.cantidad*this.currentLinea.articulo.precio;;
    this.currentLinea.descuentos=0;
    this.currentLinea.subtotalMenosDescuentos=0;
    if(this.currentLinea.porcentajeDescuento)
      this.currentLinea.descuentos = this.currentLinea.subtotal * this.currentLinea.porcentajeDescuento/100
    if(this.currentLinea.bonificacion){
      const descuentoBon = this.currentLinea.bonificacion*this.currentLinea.articulo.precio;
      if(this.currentLinea.descuentos>0)
        this.currentLinea.descuentos+=descuentoBon;
      else
        this.currentLinea.descuentos=descuentoBon;
    }
    if(this.currentLinea.descuentos){
      this.currentLinea.subtotalMenosDescuentos=this.currentLinea.subtotal-this.currentLinea.descuentos
    }
  }
  guardarArticulo(){
    if(this.articuloValido()){
      const linea = ObjectUtils.getObjectCopy(this.currentLinea);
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
      console.log(this.current);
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
  }
  
  guardar(){
    console.log(this.current);
    if(this.valid()){
      if(!this.current.id)
      this.current.id = StringUtils.getUnicKey();
      console.log(this.current);
      this.notificationService.saveItemOnCache(this.current,'pedidos');
      this.show("Se ha Guardado el pedido exitosamente. Recuerde Sincronizarla para que se registre en planta central!!");
      this.encerarPantalla();
    }
  }
  encerarPantalla(){
    this.current={};
    this.currentLinea={};
  }
  valid(){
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
    return true;
  }

}
