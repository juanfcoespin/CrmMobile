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
  private backPageUrl='tabs/client';
  constructor(
      private platform: Platform,
      private splashScreen: SplashScreen,
      private statusBar: StatusBar,
      private headerService: HeaderServices,
      private route: Router,
      private orderService: OrderServices,
      private tabService: TabServices
  ) {
    
    this.initializeApp();
    this.appTitle='JB - Mobile';
    this.viewBackButton=false;
    this.headerService.onChangeTitle().subscribe(title=>this.appTitle=title);
    this.headerService.onShowBackToClient().subscribe(show=>this.viewBackButton=show);
    this.orderService.onShowStatusMessage().subscribe(msg=>this.statusMessage=msg);
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
      this.route.navigateByUrl('first-login');
    });
    this.tabService.onPageChange().subscribe(actionPage=>{
      this.viewBackButton=true;
      switch(actionPage){
        case eActionPages.editSyncOrder:
          this.backPageUrl='tabs/order_report';
          break;
        case eActionPages.viewCarteraFromTotal:
          this.backPageUrl='tabs/carteraTotal';
          break;
        default:
          this.backPageUrl='tabs/client';
          break;
      }
    });
  }
  onBackClick(){
    // this.showBackToClient=false;
    // this.route.navigateByUrl(this.backPageUrl);
    this.backPageUrl='tabs/client'; //By default set next page to client page
  }
}
