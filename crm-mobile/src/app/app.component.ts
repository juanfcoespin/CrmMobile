import { Component } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { HeaderServices } from './services/headerServices';
import { ClientServices } from './services/clientServices';
import { Router } from '@angular/router';
import { OrderServices } from './services/orderServices';
import { NetworkServices } from './services/networkServices';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {
  appTitle: string;
  showBackToClient:boolean;
  online:boolean=false;
  statusMessage:string=null;
  constructor(
      private platform: Platform,
      private splashScreen: SplashScreen,
      private statusBar: StatusBar,
      private headerService: HeaderServices,
      private route: Router,
      private orderService: OrderServices
  ) {
    
    this.initializeApp();
    this.appTitle='CMR - Mobile';
    this.showBackToClient=false;
    this.headerService.onChangeTitle().subscribe(title=>this.appTitle=title);
    this.headerService.onShowBackToClient().subscribe(show=>this.showBackToClient=show);
    this.orderService.onShowStatusMessage().subscribe(msg=>this.statusMessage=msg);
    
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
      this.route.navigateByUrl('first-login');
    });
  }
  onBackClick(){
    this.showBackToClient=false;
    this.appTitle='Cliente';
  }
}
