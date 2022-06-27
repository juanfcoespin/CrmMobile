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
  menu:any[]=[
    {name: 'Cliente', description: 'Menu de clientes', icon:'person-circle-outline', visible: this.userService.currentUser.ModulosAcceso.Ventas},
    {name: 'Cartera Total',  description: 'Revisión general de cartera', icon:'search', visible: this.userService.currentUser.ModulosAcceso.Ventas},
    {name: 'Productos', description: 'Información general y catálogo de productos', icon:'albums-outline', visible: this.userService.currentUser.ModulosAcceso.Ventas},
    {name: 'Pedidos Enviados', description: 'Pedidos Enviados a planta central', icon:'cloud-upload-outline', visible: this.userService.currentUser.ModulosAcceso.Ventas},
    {name: 'Notificación Reacciones', description: 'Notificación de reacciones en los clientes de algún medicamento', icon:'megaphone-outline', visible: this.userService.currentUser.ModulosAcceso.FarmacoVigilancia},
    {name: 'Entrada Mercancias por Compra', description: 'Registro de entradas de mercancías basadas en órdenes de compra', icon:'enter-outline', visible: this.userService.currentUser.ModulosAcceso.Bodega},
    {name: 'Imprimir QR Entrada Mercancía', description: 'Impresión de QR asociados a articulos de Entrada de mercancía', icon:'qr-code-outline', visible: this.userService.currentUser.ModulosAcceso.Bodega}
  ]
  constructor(ac:AlertController, 
              private route: Router, 
              private reaccionService: ReaccionServices,
              private headerService: HeaderServices,
              private tabService: TabServices,
              public userService: UserServices) { 
    super(ac);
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
          path='tabs/printQrEm';
          break;
    }
    this.route.navigateByUrl(path);
  }
}
