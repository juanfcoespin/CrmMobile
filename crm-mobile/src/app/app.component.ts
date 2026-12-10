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
import { ConfigPage } from './pages/config/config.page';
import { ConfigUtils } from './utils/configUtils';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {
  appTitle: string;
  appSubTitle: string;
  viewBackButton:boolean;
  online:boolean=false;
  statusMessage:string=null;
  esBddPruebas=false;
  paddingTitle:string;
  mostrarHeader:boolean=true;
  
  private _previousUrl: string;
  private _currentUrl: string;
  private _routeHistory: string[];
  private _isGoingBack: boolean = false;
  private redirectedTologin: boolean;

  constructor(
      private platform: Platform,
      private splashScreen: SplashScreen,
      private statusBar: StatusBar,
      public router: Router,
      public route: ActivatedRoute,
      public orderService: OrderServices,
      private headerServices: HeaderServices
  ) {
    var tmp:any=performance.getEntriesByType("navigation")[0];
    console.log(tmp.type);
    //cuando se está desarrollando cada que se hace un cambio se actualiza la página y toca manualmente ir al login
    // con esto, se automatiza este proceso
    /*if(tmp.type=='reload'){
      this.router.navigateByUrl('login');
    }*/
      
    this.headerServices.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/splash' || pageUrl=='/login')
        this.mostrarHeader=false;
      else
        this.mostrarHeader=true;
    });
    this.headerServices.onViewBackButtonChange().subscribe(ver=>{
      this.viewBackButton=ver
    });

    this.initializeApp();
    this.initNavigation();
    this.viewBackButton=false;
    this.orderService.onShowStatusMessage().subscribe(msg=>this.statusMessage=msg);
    this.checkSiEsBddPruebas();
  }
  checkSiEsBddPruebas(){
    var url=ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo');
    if(url)
      this.esBddPruebas=(url.includes('test') || url.includes('localhost'));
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
    const pagesToHideBackButton=[
        'home',
        'login',
        'tabs',
        'splash',
        'first-login',
        'reacciones',
        'client'
      ];

    const tempUrl = this._currentUrl;
    const nextUrl = event.url;
    const pageName = this.getPageName(nextUrl);
    const bloquedPage = pageName ? pagesToHideBackButton.find(u => u == pageName) : null;

    if (this._isGoingBack) {
      this._isGoingBack = false;
    } else if (tempUrl && tempUrl !== '/' && tempUrl !== '' && tempUrl !== nextUrl) {
      this._routeHistory.push(tempUrl);
    }

    if (bloquedPage) {
      this._routeHistory = [];
    }

    this._currentUrl = nextUrl;
    this._previousUrl = this._routeHistory.length > 0 ? this._routeHistory[this._routeHistory.length - 1] : null;
    this.changePageTitle(this._currentUrl);
    if(pageName!=''){
      this.viewBackButton=(!bloquedPage);
      
    }else{ // porque siempre que se cambia de página primero pasa por la pagina vacía
      if(!this.redirectedTologin){
        this.redirectedTologin=true;
        this.router.navigateByUrl('login');
      }
    }
    this.paddingTitle=(this.viewBackButton)?'40px':'70px';
  }

  changePageTitle(pageUrl){
    const me=this.headerServices.getPageTitle(pageUrl);
    this.appTitle=me.titulo;
    this.appSubTitle=me.subtitulo;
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
      //this.router.navigateByUrl('login');
      //this.statusBar.styleDefault();
      //this.splashScreen.hide();
     
      //Consulto la páguina de inicio, si no indico nada se va al login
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
    const targetUrl = this._routeHistory.pop();
    if (targetUrl) {
      this._isGoingBack = true;
      this.router.navigateByUrl(targetUrl).then(navigated => {
        if (!navigated) {
          this._isGoingBack = false;
        }
      }).catch(() => {
        this._isGoingBack = false;
      });
    } else {
      this.router.navigateByUrl('/tabs/home');
    }
  }
}
