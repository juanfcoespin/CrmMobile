import { Component, OnInit } from '@angular/core';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';
import { Router } from '@angular/router';
import { HeaderServices } from 'src/app/services/headerServices';
import { TabServices } from 'src/app/services/tabServices';
import { ReaccionServices } from 'src/app/services/reaccionServices';
import { UserServices } from 'src/app/services/userServices';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage extends BasePage implements OnInit {
  menu:any[];
  constructor(ac:AlertController, 
              private route: Router, 
              private reaccionService: ReaccionServices,
              private headerService: HeaderServices,
              private tabService: TabServices,
              public userService: UserServices) { 
    super(ac);
    this.inicializarModulos();
  }
  inicializarModulos(){
    let verVentas=false;
    let verBodega=false;
    let verFarmacoVigilancia=false;
    
    UserServices.logMe.appName='Jb - Mobile';
    
    if(this.userService.esUsuarioPublicoFarmacoVigilancia()){
      verFarmacoVigilancia=true;
    }else{
      verVentas=this.userService.currentUser.ModulosAcceso.Ventas;
      verFarmacoVigilancia=this.userService.currentUser.ModulosAcceso.FarmacoVigilancia;
      verBodega=this.userService.currentUser.ModulosAcceso.Bodega;
    }
    this.logLogin(verVentas, verFarmacoVigilancia, verBodega);
    this.menu=[
      {name: 'Cliente', description: 'Menu de clientes', icon:'person-circle-outline', visible: verVentas},
      {name: 'Cartera Total',  description: 'Revisión general de cartera', icon:'search', visible: verVentas},
      {name: 'Productos', description: 'Información general y catálogo de productos', icon:'albums-outline', verVentas},
      {name: 'Pedidos Enviados', description: 'Pedidos Enviados a planta central', icon:'cloud-upload-outline', visible: verVentas},
      {name: 'Notificación Reacciones', description: 'Notificación de reacciones en los clientes de algún medicamento', icon:'megaphone-outline', visible: verFarmacoVigilancia},
      {name: 'Entrada Mercancias por Compra', description: 'Registro de entradas de mercancías basadas en órdenes de compra', icon:'enter-outline', visible: verBodega},
      {name: 'Imprimir QR Entrada Mercancía', description: 'Impresión de QR asociados a articulos de Entrada de mercancía', icon:'qr-code-outline', visible: verBodega},
      {name: 'Mover Articulos', description: 'Mover Artículos dentro de la bodega', icon:'move-outline', visible: verBodega},
      {name: 'Picking Producción', description: 'Picking de Materia Prima y material de empaque para producción', icon:'cart', visible: verBodega}
    ]
  }
  logLogin(verVentas, verFarmacoVigilancia, verBodega){
    if(verVentas && !verFarmacoVigilancia && !verBodega){
      UserServices.logMe.appName='Toma de Pedidos Ventas';
    }
    if(!verVentas && verFarmacoVigilancia && !verBodega){
      UserServices.logMe.appName='Fármaco Vigilancia';
    }
    if(!verVentas && !verFarmacoVigilancia && verBodega){
      UserServices.logMe.appName='QR Bodega';
    }
    if(this.userService.currentUser){
      UserServices.logMe.userName=this.userService.currentUser.Nombre;
    }
    UserServices.logMe.Obs="Login";
    this.userService.log();
  }
  ngOnInit() {}
  goToPage(menuItemName){
    let path='';
    switch(menuItemName){
      case 'Cliente':
        this.tabService.marcAsTouched('Cliente');
        path='tabs/client';
        break;
      case 'Cartera Total':
        path='tabs/carteraTotal';
        break;
      case 'Productos':
        path='tabs/product';
        break;
      case 'Pedidos Enviados':
        path='tabs/order_report';
        break;
      case 'Notificación Reacciones':
        this.reaccionService.clearReaccion();
        path='tabs/reacciones';
        break;
      case 'Entrada Mercancias por Compra':
        path='tabs/emCompra';
        break;
      case 'Imprimir QR Entrada Mercancía':
        path='tabs/listadoEm';
        break;
      case 'Mover Articulos':
        path='tabs/moverArticulos';
        break;
      case 'Picking Producción':
          path='tabs/pickingProduccion';
          break;
        
    }
    this.route.navigateByUrl(path);
  }
}
