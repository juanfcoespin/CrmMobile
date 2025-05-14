"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_config_config_module_ts"],{

/***/ 84675:
/*!*******************************************************!*\
  !*** ./src/app/pages/config/config-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigPageRoutingModule": () => (/* binding */ ConfigPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _config_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config.page */ 85174);




const routes = [
    {
        path: '',
        component: _config_page__WEBPACK_IMPORTED_MODULE_0__.ConfigPage
    }
];
let ConfigPageRoutingModule = class ConfigPageRoutingModule {
};
ConfigPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ConfigPageRoutingModule);



/***/ }),

/***/ 87564:
/*!***********************************************!*\
  !*** ./src/app/pages/config/config.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigPageModule": () => (/* binding */ ConfigPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _config_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config-routing.module */ 84675);
/* harmony import */ var _config_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.page */ 85174);
/* harmony import */ var _configPages_config_vendor_config_vendor_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../configPages/config-vendor/config-vendor.module */ 27698);
/* harmony import */ var _configPages_sync_catalogs_sync_catalogs_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../configPages/sync-catalogs/sync-catalogs.module */ 1825);
/* harmony import */ var src_app_components_loading_loading_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/loading/loading.component */ 51594);










let ConfigPageModule = class ConfigPageModule {
};
ConfigPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule,
            _config_routing_module__WEBPACK_IMPORTED_MODULE_0__.ConfigPageRoutingModule,
            _configPages_config_vendor_config_vendor_module__WEBPACK_IMPORTED_MODULE_2__.ConfigVendorPageModule,
            _configPages_sync_catalogs_sync_catalogs_module__WEBPACK_IMPORTED_MODULE_3__.SyncCatalogsPageModule
        ],
        declarations: [_config_page__WEBPACK_IMPORTED_MODULE_1__.ConfigPage, src_app_components_loading_loading_component__WEBPACK_IMPORTED_MODULE_4__.LoadingComponent]
    })
], ConfigPageModule);



/***/ }),

/***/ 85174:
/*!*********************************************!*\
  !*** ./src/app/pages/config/config.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigPage": () => (/* binding */ ConfigPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _config_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config.page.html?ngResource */ 56029);
/* harmony import */ var _config_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.page.scss?ngResource */ 72047);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/configServices */ 78042);









let ConfigPage = class ConfigPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, catalogService, userService, configService) {
        super(ac);
        this.ac = ac;
        this.catalogService = catalogService;
        this.userService = userService;
        this.configService = configService;
        this.configEtiqueta = {};
        this.catalogMessage = 'Preparando Sincronización de catálogos';
        this.busy = false;
        this.setCatalogServiceSubscriptions();
        if (this.userService.currentUser && this.userService.currentUser.ModulosAcceso) {
            this.esPerfilBodega = this.userService.currentUser.ModulosAcceso.Bodega;
            this.esPerfilVentas = this.userService.currentUser.ModulosAcceso.Ventas;
        }
        if (src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__.ConfigServices.localConfig && src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__.ConfigServices.localConfig.etiqueta) {
            this.configEtiqueta = src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__.ConfigServices.localConfig.etiqueta;
            console.log(this.configEtiqueta);
        }
    }
    ngOnInit() {
    }
    guardarConfigBodega() {
        this.configService.setEtiquetaConf(src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__.ConfigServices.localConfig, this.configEtiqueta.ancho, this.configEtiqueta.alto, this.configEtiqueta.left, this.configEtiqueta.top);
        this.show("Se ha guardado la configuración Correctamente!!");
    }
    sincronizarTodos() {
        this.catalogService.sincronizarTodos();
        //this.catalogService.sincronizarTodos(['infoVisitador','visitasPendientes']);
    }
    setCatalogServiceSubscriptions() {
        this.catalogService.onSyncMessage().subscribe(msg => {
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
        this.catalogService.onCatalogLoaded().subscribe(() => {
            this.busy = false;
        });
    }
};
ConfigPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices },
    { type: src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__.ConfigServices }
];
ConfigPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-config',
        template: _config_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_config_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ConfigPage);



/***/ }),

/***/ 72047:
/*!**********************************************************!*\
  !*** ./src/app/pages/config/config.page.scss?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

module.exports = ".title {\n  font-size: 12px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbmZpZy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxlQUFBO0FBQ0oiLCJmaWxlIjoiY29uZmlnLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi50aXRsZXtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxufSJdfQ== */";

/***/ }),

/***/ 56029:
/*!**********************************************************!*\
  !*** ./src/app/pages/config/config.page.html?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n    <ion-item-group>\r\n        \r\n        <ion-item-divider>\r\n            <ion-label>Sincronizar Catalogos</ion-label>\r\n        </ion-item-divider>\r\n        <app-loading [show]=\"busy\" [text]=\"catalogMessage\"></app-loading>\r\n        <div *ngIf=\"!busy\" style=\"text-align: center;\">\r\n            <ion-button (click)=\"sincronizarTodos()\">Sincronizar Todos</ion-button>\r\n        </div>\r\n        <div *ngFor=\"let cItem of catalogService.catalogs\">\r\n            <app-sync-catalogs  *ngIf=\"cItem.ver\" [catalog]=\"cItem\"></app-sync-catalogs>\r\n        </div>\r\n        <div *ngIf=\"esPerfilBodega || esPerfilVentas\">\r\n            <ion-item-divider >\r\n                <ion-label>Configuraciones Etiquetas</ion-label>\r\n            </ion-item-divider>\r\n            <ion-item>\r\n                <ion-label position=\"floating\">Ancho Etiqueta:</ion-label>\r\n                <ion-input [(ngModel)]=\"configEtiqueta.ancho\"></ion-input>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"esPerfilBodega\">\r\n                <ion-label position=\"floating\">Alto Etiqueta:</ion-label>\r\n                <ion-input [(ngModel)]=\"configEtiqueta.alto\"></ion-input>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"esPerfilBodega\">\r\n                <ion-label position=\"floating\">Espaciado Superior:</ion-label>\r\n                <ion-input [(ngModel)]=\"configEtiqueta.top\"></ion-input>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"esPerfilBodega\">\r\n                <ion-label position=\"floating\">Espaciado Izquierdo:</ion-label>\r\n                <ion-input [(ngModel)]=\"configEtiqueta.left\"></ion-input>\r\n            </ion-item>\r\n            <div style=\"text-align: center;\">\r\n                <ion-button fill=\"outline\" (click)=\"guardarConfigBodega()\">Guardar Configuración</ion-button>\r\n            </div>\r\n        </div>\r\n        <ion-item-divider>\r\n          <ion-label>Acerca de </ion-label>\r\n        </ion-item-divider>\r\n        <table align=\"center\">\r\n            <tr>\r\n                <td class=\"title\" style=\"padding-top: 15px;\" align=\"center\">\r\n                    <h6>Versión: 3.4.9.0 (08 May 2025)</h6>\r\n                </td>\r\n            </tr>\r\n            <tr>\r\n                <td class=\"title\" style=\"padding-top: 10px; padding-bottom: 10px\" align=\"center\">Desarrollado por:</td>\r\n            </tr>\r\n            <tr>\r\n                <td align=\"center\">\r\n                    <img style=\"width: 80px;\" src=\"../../../assets/img/techtools.svg\">\r\n                </td>\r\n            </tr>\r\n            <tr>\r\n                <td class=\"title\" style=\"padding-bottom: 10px\" align=\"center\">\r\n                    <a target=\"blank\" href=\"https://techtoolsec.com\">https://techtoolsec.com</a>\r\n                </td>\r\n            </tr>\r\n        </table>\r\n        <app-config-vendor></app-config-vendor>\r\n    </ion-item-group>\r\n</ion-content>\r\n    \r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_config_config_module_ts.js.map