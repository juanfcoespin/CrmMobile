import { Component } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { ClientServices } from './services/clientServices';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { OrderServices } from './services/orderServices';
import { NetworkServices } from './services/networkServices';
import { TabServices } from './services/tabServices';
import { filter } from 'rxjs/operators';
import { HeaderServices } from './services/headerServices';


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
  private _previousUrl: string;
  private _currentUrl: string;
  private _routeHistory: string[];
  constructor(
      private platform: Platform,
      private splashScreen: SplashScreen,
      private statusBar: StatusBar,
      public router: Router,
      public route: ActivatedRoute,
      public orderService: OrderServices,
      private headerServices: HeaderServices
  ) {
    this.initializeApp();
    this.initNavigation();
    this.appTitle='JB - Mobile';
    this.viewBackButton=false;
    this.orderService.onShowStatusMessage().subscribe(msg=>this.statusMessage=msg);
    this.showBackButton();
  }
  initNavigation(){
    this._routeHistory = [];
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this._setURLs(event);
      });
  }
  //se dispara cada que se cambia de página
  // se oculta el botón de 'atras' cuando la página está en el arreglo pagesToHideBackButton
  private _setURLs(event: NavigationEnd): void {
    if(this._currentUrl=='/')
      return;
    const tempUrl = this._currentUrl;
    this._previousUrl = tempUrl;
    this._currentUrl = event.urlAfterRedirects;
    this._routeHistory.push(event.urlAfterRedirects);
    this.changePageTitle(this._currentUrl);
    let pageName=this.getPageName(this._currentUrl);
    let bloquedPage= (this.pagesToHideBackButton.find(u=>u==pageName));
    this.viewBackButton=(!bloquedPage);
  }
  showBackButton(){
    this.pagesToHideBackButton=[
      'home',
      'login',
      'first-login',
      'reacciones'
    ];
  }
  changePageTitle(pageUrl){
    this.appTitle=this.headerServices.getPageTitle(pageUrl)
    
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
      //this.router.navigateByUrl('login');
      //Consulto la páguina de inicio, si no indico nada
      // se va al login
      // this.route.queryParams.subscribe(params => {
      //   console.log(params); // ...?initPage=reacciones
      //   const initPage = params.initPage;
      //   if(initPage)
      //     this.router.navigateByUrl(initPage);
      //   else
      //     this.router.navigateByUrl('login');
      // });
      
    });
  }
  myGoBack(){
    this.router.navigateByUrl(this._previousUrl);
  }
}
