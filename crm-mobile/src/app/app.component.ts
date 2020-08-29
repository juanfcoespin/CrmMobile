import { Component } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { HeaderServices } from './services/headerServices';
import { ClientServices } from './services/clientServices';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {
  appTitle: string;
  showBackToClient:boolean;
  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private headerService: HeaderServices,
  ) {
    
    this.initializeApp();
    this.appTitle='CMR - Mobile';
    this.showBackToClient=false;
    this.headerService.onChangeTitle().subscribe(title=>this.appTitle=title);
    this.headerService.onShowBackToClient().subscribe(show=>this.showBackToClient=show);
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }
  onBackClick(){
    this.showBackToClient=false;
    this.appTitle='Cliente';
  }
}
