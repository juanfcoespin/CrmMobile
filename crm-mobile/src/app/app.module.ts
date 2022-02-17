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
import { OrderServices } from './services/orderServices';
import { StringUtils } from './utils/stringUtils';
import { NumberUtils } from './utils/numberUtils';
import { HeaderServices } from './services/headerServices';
import { NotificationServices } from './services/notificationServices';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VendorServices } from './services/vendorServices';
import { CatalogServices } from './services/catalogServices';
import { LoadingComponent } from './components/loading/loading.component';
import { TabServices } from './services/tabServices';
import { PagoServices } from './services/pagoServices';
import { CarteraServices } from './services/carteraServices';
import { ObjectUtils } from './utils/objectUtils';
import { ReaccionServices } from './services/reaccionServices';
import { LoginServices } from './services/loginServices';


@NgModule({
  declarations: [AppComponent, HeaderComponent, LoadingComponent],
  entryComponents: [],
  imports: [
    BrowserModule, 
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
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
    StorageServices,
    OrderServices,
    StringUtils,
    HeaderServices,
    NotificationServices,    
    VendorServices,
    CatalogServices,
    TabServices,
    PagoServices,
    NumberUtils,
    ObjectUtils,
    CarteraServices,
    ReaccionServices,
    LoginServices
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
