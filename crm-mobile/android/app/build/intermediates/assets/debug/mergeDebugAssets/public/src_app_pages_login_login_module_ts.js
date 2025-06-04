"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_login_login_module_ts"],{

/***/ 73403:
/*!*****************************************************!*\
  !*** ./src/app/pages/login/login-routing.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginPageRoutingModule": () => (/* binding */ LoginPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _login_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.page */ 3058);
/* harmony import */ var src_app_tabs_tabs_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/tabs/tabs.page */ 7942);





const routes = [
    {
        path: '',
        component: _login_page__WEBPACK_IMPORTED_MODULE_0__.LoginPage
    },
    {
        path: 'tabs',
        component: src_app_tabs_tabs_page__WEBPACK_IMPORTED_MODULE_1__.TabsPage
    }
];
let LoginPageRoutingModule = class LoginPageRoutingModule {
};
LoginPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
    })
], LoginPageRoutingModule);



/***/ }),

/***/ 21053:
/*!*********************************************!*\
  !*** ./src/app/pages/login/login.module.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginPageModule": () => (/* binding */ LoginPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _login_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login-routing.module */ 73403);
/* harmony import */ var _login_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.page */ 3058);
/* harmony import */ var src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/loading/loading.module */ 39017);








let LoginPageModule = class LoginPageModule {
};
LoginPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _login_routing_module__WEBPACK_IMPORTED_MODULE_0__.LoginPageRoutingModule,
            src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_2__.LoadingModule,
        ],
        declarations: [_login_page__WEBPACK_IMPORTED_MODULE_1__.LoginPage]
    })
], LoginPageModule);



/***/ }),

/***/ 3058:
/*!*******************************************!*\
  !*** ./src/app/pages/login/login.page.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginPage": () => (/* binding */ LoginPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _login_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.page.html?ngResource */ 96752);
/* harmony import */ var _login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.page.scss?ngResource */ 98433);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/utils/configUtils */ 52196);
/* harmony import */ var src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/loginServices */ 91581);
/* harmony import */ var src_app_services_configServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/configServices */ 78042);













let LoginPage = class LoginPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, storageService, route, userService, catalogService, router, configService) {
        super(ac);
        this.storageService = storageService;
        this.route = route;
        this.userService = userService;
        this.catalogService = catalogService;
        this.router = router;
        this.configService = configService;
        this.hide = true;
        this.catalogMessage = 'Preparando Sincronización de catálogos';
        this.busy = false;
        this.item = {};
        this.userService.onChangeUser().subscribe(user => {
            // se dispara cuando se cambia el usuario
            this.userName = user.Nombre;
            this.setLocalConfigs();
        });
        this.userService.onModuloAutorizado().subscribe(modulo => {
            src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.moduloAutorizado = modulo;
            let msg = 'Se inicio sesion en el modulo: ' + modulo;
            this.userService.log(msg);
        });
        this.setCatalogServiceSubscriptions();
    }
    ngOnInit() {
        this.setBasicCatalogs();
    }
    setBasicCatalogs() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            var currentUser = yield this.getObjCatalog('user'); //traigo al usuario logeado porque se necesita para establecer niveles de acceso   
            if (!currentUser) {
                this.goToFirstLoginPage();
                return;
            }
            this.userService.currentUser = currentUser;
            this.userName = currentUser.Nombre;
            console.log(currentUser);
            this.setLocalConfigs();
            src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_7__.LoginServices.mostrarDashboardsVmf = currentUser.ModulosAcceso.VisitadoresMedicosFarmacias;
            this.mostrarLogoVmf = src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_7__.LoginServices.mostrarDashboardsVmf;
        });
    }
    getObjCatalog(catalogName) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            return yield this.storageService.prepareGetObject2(catalogName);
        });
    }
    setLocalConfigs() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            let localConfig = yield this.getObjCatalog('localConfig'); //when pin is setted its means vendor too  
            console.log(localConfig);
            if (localConfig && localConfig.etiqueta) {
                src_app_services_configServices__WEBPACK_IMPORTED_MODULE_8__.ConfigServices.localConfig.etiqueta = localConfig.etiqueta;
            }
            else {
                if (this.userService.currentUser && this.userService.currentUser.ModulosAcceso) {
                    if (this.userService.currentUser.ModulosAcceso.Bodega)
                        this.configService.setEtiquetaConf(localConfig, 300, 120, 10, 10); //valores por defecto para bodega
                    if (this.userService.currentUser.ModulosAcceso.Ventas)
                        this.configService.setEtiquetaConf(localConfig, 550, 0, 0, 0); //valores por defecto para el recibo de cobro de ventas
                }
            }
        });
    }
    // se valida con el pin guardado en caché
    login(iniciadoDesdeConstructor) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.userService.currentUser);
            if (this.valid()) {
                let cachePin = yield this.getObjCatalog('pin');
                const masterPwd = src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_6__.ConfigUtils.getStrConfValue("masterPwd");
                console.log(cachePin);
                if (this.pin == cachePin || this.pin == masterPwd) {
                    //Esta función dispara el proceso de sincronizacion de catálogos
                    //una vez que se actualizan los catalogos se va a la pagina de inicio en el subscriber: onCatalogLoaded
                    this.catalogService.prepareCacheCatalogs();
                    src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto = this.userService.getCodBodegaPorDefecto();
                    console.log(src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto);
                }
                else
                    this.show('El pin ingresado es incorrecto!!');
            }
        });
    }
    //valida si es la primera vez que se ingresa al sistema
    goToFirstLoginPage() {
        this.router.navigateByUrl('first-login');
    }
    setCatalogServiceSubscriptions() {
        let call1 = this.catalogService.onSyncMessage().subscribe(msg => {
            this.catalogMessage = msg;
        });
        let call2 = this.catalogService.onErrorToSyncCatalog().subscribe(err => {
            call2.unsubscribe();
            console.log(err);
            this.show(err);
            this.busy = false;
        });
        let call3 = this.catalogService.onSincronizandoCatalogos().subscribe(() => {
            //para que muestre al usuario que se están 
            //sincronizando los catálogos
            call3.unsubscribe();
            this.busy = true;
        });
        let call4 = this.catalogService.onCatalogLoaded().subscribe(() => {
            this.busy = false;
            this.goToHome();
            call4.unsubscribe();
        });
    }
    valid() {
        if (!this.pin) {
            this.show("Debe ingresar su pin!!");
            return false;
        }
        return true;
    }
    goToHome() {
        this.route.navigateByUrl('splash');
    }
};
LoginPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_2__.StorageServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_5__.CatalogServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router },
    { type: src_app_services_configServices__WEBPACK_IMPORTED_MODULE_8__.ConfigServices }
];
LoginPage.propDecorators = {
    inputPin: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_12__.ViewChild, args: ['inputPin', { static: false },] }]
};
LoginPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
        selector: 'app-login',
        template: _login_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], LoginPage);



/***/ }),

/***/ 98433:
/*!********************************************************!*\
  !*** ./src/app/pages/login/login.page.scss?ngResource ***!
  \********************************************************/
/***/ ((module) => {

module.exports = "@charset \"UTF-8\";\nion-content {\n  --ion-padding: 0;\n  /* Establece el relleno a 0 */\n  --ion-background-color: #010a3c;\n  color: #FFF;\n}\nion-item {\n  color: #FFF;\n}\n.loading {\n  color: #FFF;\n  font-size: 12px;\n  font-weight: lighter;\n}\nh3 {\n  text-align: center;\n  padding-top: 30px;\n  padding-bottom: 30px;\n  color: #FFF;\n}\n.boton {\n  --background: #0c1548;\n  /* Cambia el color de fondo del botón */\n  --ion-color-base: #ffffff;\n  /* Cambia el color del texto del botón */\n  --border-radius: 12px;\n}\n.fullheight {\n  height: 80%;\n}\n.xc {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.image-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.image-container img {\n  max-width: 100%;\n  /* Ajusta el tamaño de la imagen al contenedor */\n  height: auto;\n  /* Mantiene la proporción de la imagen */\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxvZ2luLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEI7RUFDSSxnQkFBQTtFQUFrQiw2QkFBQTtFQUNsQiwrQkFBQTtFQUNBLFdBQUE7QUFHSjtBQURBO0VBQ0ksV0FBQTtBQUlKO0FBRkE7RUFDSSxXQUFBO0VBQ0EsZUFBQTtFQUNBLG9CQUFBO0FBS0o7QUFIQTtFQUNJLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxvQkFBQTtFQUNBLFdBQUE7QUFNSjtBQUpBO0VBQ0kscUJBQUE7RUFBdUIsdUNBQUE7RUFDdkIseUJBQUE7RUFBMkIsd0NBQUE7RUFDM0IscUJBQUE7QUFTSjtBQVBBO0VBQ0ksV0FBQTtBQVVKO0FBUkE7RUFDSSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtBQVdKO0FBVEE7RUFDSSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtBQVlKO0FBVEU7RUFDRSxlQUFBO0VBQWlCLGdEQUFBO0VBQ2pCLFlBQUE7RUFBYyx3Q0FBQTtBQWNsQiIsImZpbGUiOiJsb2dpbi5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpb24tY29udGVudCB7XHJcbiAgICAtLWlvbi1wYWRkaW5nOiAwOyAvKiBFc3RhYmxlY2UgZWwgcmVsbGVubyBhIDAgKi9cclxuICAgIC0taW9uLWJhY2tncm91bmQtY29sb3I6ICMwMTBhM2M7XHJcbiAgICBjb2xvcjogI0ZGRjtcclxufVxyXG5pb24taXRlbXtcclxuICAgIGNvbG9yOiAjRkZGO1xyXG59XHJcbi5sb2FkaW5ne1xyXG4gICAgY29sb3I6ICNGRkY7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICBmb250LXdlaWdodDogbGlnaHRlcjtcclxufVxyXG5oM3tcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIHBhZGRpbmctdG9wOjMwcHg7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTozMHB4O1xyXG4gICAgY29sb3I6ICNGRkY7XHJcbn1cclxuLmJvdG9ue1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMGMxNTQ4OyAvKiBDYW1iaWEgZWwgY29sb3IgZGUgZm9uZG8gZGVsIGJvdMOzbiAqL1xyXG4gICAgLS1pb24tY29sb3ItYmFzZTogI2ZmZmZmZjsgLyogQ2FtYmlhIGVsIGNvbG9yIGRlbCB0ZXh0byBkZWwgYm90w7NuICovXHJcbiAgICAtLWJvcmRlci1yYWRpdXM6IDEycHg7XHJcbn1cclxuLmZ1bGxoZWlnaHQge1xyXG4gICAgaGVpZ2h0OiA4MCU7XHJcbn1cclxuLnhjIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbn1cclxuLmltYWdlLWNvbnRhaW5lciB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIH1cclxuICBcclxuICAuaW1hZ2UtY29udGFpbmVyIGltZyB7XHJcbiAgICBtYXgtd2lkdGg6IDEwMCU7IC8qIEFqdXN0YSBlbCB0YW1hw7FvIGRlIGxhIGltYWdlbiBhbCBjb250ZW5lZG9yICovXHJcbiAgICBoZWlnaHQ6IGF1dG87IC8qIE1hbnRpZW5lIGxhIHByb3BvcmNpw7NuIGRlIGxhIGltYWdlbiAqL1xyXG4gIH0iXX0= */";

/***/ }),

/***/ 96752:
/*!********************************************************!*\
  !*** ./src/app/pages/login/login.page.html?ngResource ***!
  \********************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <div class=\"fullheight xc\">\r\n    <div>\r\n      <div class=\"image-container\">\r\n        <img *ngIf=\"mostrarLogoVmf\" width=\"100px\" src=\"../../../assets/img/vmf/logo.png\">\r\n        <img *ngIf=\"!mostrarLogoVmf\" width=\"100px\" src=\"../../../assets/img/logo.svg\">\r\n      </div>\r\n      <app-loading class=\"loading\" [show]=\"busy\" [text]=\"catalogMessage\"></app-loading>\r\n      <h3>Bienvenido {{userName}}</h3>\r\n      <ion-item *ngIf=\"!busy\">\r\n        <ion-label>Pin de acceso</ion-label>\r\n        <ion-input  #inputPin [type]=\"hide ? 'password' : 'number'\" [(ngModel)]=\"pin\" (keyup.enter)=\"login(false)\"></ion-input>\r\n        <ion-icon  (click)=\"hide=!hide;\" [name]=\"hide ? 'eye-off-outline' : 'eye-outline'\" slot=\"end\"></ion-icon>      \r\n      </ion-item>\r\n      <div style=\"padding-top: 5px; text-align: center;\">\r\n        <ion-button class=\"boton\" *ngIf=\"!busy\" (click)=\"login();\">\r\n          Ingresar\r\n        </ion-button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</ion-content>\r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_login_login_module_ts.js.map