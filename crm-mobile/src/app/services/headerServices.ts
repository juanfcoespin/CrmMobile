import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class HeaderServices{
    constructor(){
    }
    getPageTitle(pageUrl){
      let ms="JB - Mobile";
      switch(pageUrl){
          case '/tabs/cartera':
            ms="Cartera";
            break;
          case '/tabs/pago':
            ms="Registrar Pago";
            break;
          case '/tabs/order':
            ms="Pedido";
            break;
          case '/tabs/order_report':
            ms="Pedidos Sincronizados";
            break;
          case '/tabs/notification':
            ms="Notificaciones";
            break;
          case '/tabs/client':
            ms="Menú Cliente";
            break;
          case '/tabs/config':
            ms="Configuraciones";
            break;
          case '/tabs/reacciones':
            ms="Farmaco Vigilancia";
            break;
          case '/reacciones':
            ms="Farmaco Vigilancia";
            break;
        }
        console.log(pageUrl);
        return ms;
    }
}
