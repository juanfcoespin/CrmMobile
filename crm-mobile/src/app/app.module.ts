import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Network } from '@ionic-native/network/ngx';
import {IonicStorageModule} from '@ionic/storage';
import { NetworkServices } from './services/networkServices';
import { HeaderComponent } from './components/header/header.component';
import { HttpClientModule } from '@angular/common/http';
import { ClientServices } from './services/clientServices';
import { StorageServices } from './services/storageService';
import { ProductServices } from './services/productServices';
import { OrderServices } from './services/orderServices';
import { StringUtils } from './utils/stringUtils';
import { HeaderServices } from './services/headerServices';
import { TabServices } from './services/tabServices';
import { CarteraServices } from './services/carteraServices';
import { NotificationServices } from './services/notificationServices';
import { CatalogUtils } from './utils/catalogUtils';

@NgModule({
  declarations: [AppComponent, HeaderComponent],
  entryComponents: [],
  imports: [
    BrowserModule, 
    HttpClientModule,
    IonicModule.forRoot(), 
    IonicStorageModule.forRoot(),
    AppRoutingModule],
  providers: [
    StatusBar,
    SplashScreen,
    Network,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    NetworkServices,
    ClientServices,
    ProductServices,
    StorageServices,
    OrderServices,
    StringUtils,
    HeaderServices,
    TabServices,
    CarteraServices, 
    NotificationServices,
    CatalogUtils
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
