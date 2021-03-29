import { Component } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { HeaderServices } from './services/headerServices';
import { ClientServices } from './services/clientServices';
import { Router } from '@angular/router';
import { OrderServices } from './services/orderServices';
import { NetworkServices } from './services/networkServices';
import { TabServices } from './services/tabServices';
import { eActionPages } from './msg/pageMsg';
import { Location } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {
  appTitle: string;
  viewBackButton:boolean;
  online:boolean=false;
  statusMessage:string=null;
  pagesToHideBackButton:any[];
  constructor(
      private platform: Platform,
      private splashScreen: SplashScreen,
      private statusBar: StatusBar,
      private headerService: HeaderServices,
      private route: Router,
      private orderService: OrderServices,
      public location: Location
  ) {
    
    this.initializeApp();
    this.appTitle='JB - Mobile';
    this.viewBackButton=false;
    //this.headerService.onChangeTitle().subscribe(title=>this.appTitle=title);
    this.headerService.onShowBackToClient().subscribe(show=>this.viewBackButton=show);
    this.orderService.onShowStatusMessage().subscribe(msg=>this.statusMessage=msg);
    this.showBackButton();
  }
  showBackButton(){
    this.pagesToHideBackButton=[
      'home',
      'login',
      'first-login'
    ];
    //se dispara cada que se cambia de página
    // se oculta el botón de 'atras' cuando la página está en el arreglo pagesToHideBackButton
    this.location.onUrlChange(url=>{
      //url ex: /tabs/home
      if(url){
        this.changePageTitle(url);
        let pageName=this.getPageName(url);
        let bloquedPage= (this.pagesToHideBackButton.find(u=>u==pageName));
        this.viewBackButton=(!bloquedPage);
      }
    });
  }
  changePageTitle(pageUrl){
    console.log(pageUrl);
    switch(pageUrl){
      case '/tabs/cartera':
        this.appTitle="Cartera";
        break;
      case '/tabs/order':
        this.appTitle="Pedido";
        break;
      case '/tabs/order_report':
        this.appTitle="Pedidos Sincronizados";
        break;
      case '/tabs/notification':
        this.appTitle="Notificaciones";
        break;
      case '/tabs/client':
        this.appTitle="Menú Cliente";
        break;
      default:
        this.appTitle="JB - Mobile";
        break;
    }
  }
  getPageName(url){
    if(url){
      let matrix = url.split('/');
      if(matrix.length>0)
        return matrix[matrix.length-1];
    }
    return null;
  }
  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
      this.route.navigateByUrl('first-login');
    });
  }
  myGoBack(){
    this.location.back();
  }
}
