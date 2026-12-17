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
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _config_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config.page.html?ngResource */ 56029);
/* harmony import */ var _config_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config.page.scss?ngResource */ 72047);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/configServices */ 78042);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @capacitor/filesystem */ 91662);












let ConfigPage = class ConfigPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, catalogService, userService, configService, storageService, notificationService, platform) {
        super(ac);
        this.ac = ac;
        this.catalogService = catalogService;
        this.userService = userService;
        this.configService = configService;
        this.storageService = storageService;
        this.notificationService = notificationService;
        this.platform = platform;
        this.configEtiqueta = {};
        this.catalogMessage = 'Preparando Sincronización de catálogos';
        this.busy = false;
        this.exportando = false;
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
    exportarDatos() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.ac.create({
                header: 'Confirmar Exportación',
                message: 'Por favor revise que los datos a exportar sean correctos, ya que ingresarán al sistema tal cual se encuentran.',
                buttons: [
                    {
                        text: 'Cancelar',
                        role: 'cancel'
                    },
                    {
                        text: 'Exportar',
                        handler: () => {
                            this.procesarExportarDatos();
                        }
                    }
                ]
            });
            yield alert.present();
        });
    }
    procesarExportarDatos() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            this.exportando = true;
            try {
                // 1. Obtener de caché exclusivamente los datos de la pestaña notificaciones
                const pendingData = yield this.storageService.getPendingCacheData();
                // Complementar con datos en memoria de notificationService si existieran
                const orders = (pendingData.orders && pendingData.orders.length > 0)
                    ? pendingData.orders
                    : (this.notificationService.orders || []);
                const pagos = (pendingData.pagos && pendingData.pagos.length > 0)
                    ? pendingData.pagos
                    : (this.notificationService.pagos || []);
                const pedidos = (pendingData.pedidos && pendingData.pedidos.length > 0)
                    ? pendingData.pedidos
                    : (this.notificationService.pedidos || []);
                const visitas = (pendingData.visitas && pendingData.visitas.length > 0)
                    ? pendingData.visitas
                    : (this.notificationService.visitas || []);
                const reacciones = (pendingData.reacciones && pendingData.reacciones.length > 0)
                    ? pendingData.reacciones
                    : (this.notificationService.reacciones || []);
                const exportData = {
                    orders: orders,
                    pagos: pagos,
                    pedidos: pedidos
                };
                if (visitas.length > 0) {
                    exportData.visitas = visitas;
                }
                if (reacciones.length > 0) {
                    exportData.reacciones = reacciones;
                }
                const countOrders = orders.length;
                const countPagos = pagos.length;
                const countPedidos = pedidos.length;
                const countVisitas = visitas.length;
                const countReacciones = reacciones.length;
                const totalRegistros = countOrders + countPagos + countPedidos + countVisitas + countReacciones;
                if (totalRegistros === 0) {
                    this.show('No hay pedidos ni cobros pendientes de sincronizar en la caché para exportar.', 'Caché Vacía');
                    this.exportando = false;
                    return;
                }
                // 2. Generar JSON con formato estructurado
                const jsonContent = JSON.stringify(exportData, null, 2);
                const fecha = new Date();
                const pad = (n) => n.toString().padStart(2, '0');
                const timeStamp = `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}_${pad(fecha.getHours())}-${pad(fecha.getMinutes())}-${pad(fecha.getSeconds())}`;
                const fileName = `crm_pendientes_sincronizar_${timeStamp}.json`;
                const blob = new Blob([jsonContent], { type: 'application/json' });
                const isNative = this.platform.is('capacitor') || this.platform.is('cordova') || this.platform.is('hybrid');
                let guardadoEnMovil = false;
                let rutaGuardado = '';
                if (isNative) {
                    try {
                        const status = yield _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Filesystem.checkPermissions();
                        if ((status === null || status === void 0 ? void 0 : status.publicStorage) !== 'granted') {
                            yield _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Filesystem.requestPermissions();
                        }
                    }
                    catch (permErr) {
                        console.warn('Verificación de permisos:', permErr);
                    }
                    try {
                        // 1. Intentar guardar en la carpeta pública "Download" del teléfono
                        try {
                            yield _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Filesystem.writeFile({
                                path: `Download/${fileName}`,
                                data: jsonContent,
                                directory: _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Directory.ExternalStorage,
                                encoding: _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Encoding.UTF8,
                                recursive: true
                            });
                            guardadoEnMovil = true;
                            rutaGuardado = 'la carpeta Descargas';
                        }
                        catch (eExt) {
                            console.warn('No se pudo escribir en ExternalStorage/Download, probando en Documents:', eExt);
                            // 2. Fallback a la carpeta pública "Documents"
                            yield _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Filesystem.writeFile({
                                path: fileName,
                                data: jsonContent,
                                directory: _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Directory.Documents,
                                encoding: _capacitor_filesystem__WEBPACK_IMPORTED_MODULE_8__.Encoding.UTF8,
                                recursive: true
                            });
                            guardadoEnMovil = true;
                            rutaGuardado = 'la carpeta Documentos';
                        }
                    }
                    catch (eNative) {
                        console.error('Error al guardar con Filesystem nativo:', eNative);
                    }
                }
                // Si estamos en navegador Web o si falló el guardado nativo, descargar por el navegador
                if (!guardadoEnMovil) {
                    this.descargarArchivoWeb(blob, fileName);
                }
                let detalle = `• <b>Pedidos de Venta:</b> ${countOrders}<br/>• <b>Cobros / Pagos:</b> ${countPagos}`;
                if (countPedidos > 0) {
                    detalle += `<br/>• <b>Pedidos Transfer:</b> ${countPedidos}`;
                }
                if (countVisitas > 0) {
                    detalle += `<br/>• <b>Visitas:</b> ${countVisitas}`;
                }
                if (countReacciones > 0) {
                    detalle += `<br/>• <b>Farmacovigilancia:</b> ${countReacciones}`;
                }
                const ubicacionMsg = guardadoEnMovil
                    ? `Guardado en <b>${rutaGuardado}</b> de tu teléfono.`
                    : `Descargado en tu carpeta de <b>Descargas</b>`;
                const mensaje = `
        <b>Se han exportado:</b>
        ${detalle}<br/>
        <b>Ubicación:</b><br/>${ubicacionMsg}<br/>
        <b>Archivo:</b><br/>"${fileName}"<br/>
        <span style="color: #eb445a; font-weight: 500;">
          Enviar el archivo a Sistemas de JB para procesarlo
        </span>
      `;
                this.show(mensaje, 'Exportación Exitosa');
            }
            catch (error) {
                console.error('Error al exportar datos:', error);
                this.show('Ocurrió un error al exportar los datos: ' + ((error === null || error === void 0 ? void 0 : error.message) || error), 'Error');
            }
            finally {
                this.exportando = false;
            }
        });
    }
    descargarArchivoWeb(blob, fileName) {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }, 2000);
    }
};
ConfigPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices },
    { type: src_app_services_configServices__WEBPACK_IMPORTED_MODULE_5__.ConfigServices },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_6__.StorageServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_7__.NotificationServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.Platform }
];
ConfigPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-config',
        template: _config_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_config_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ConfigPage);



/***/ }),

/***/ 93568:
/*!********************************************************************!*\
  !*** ./node_modules/@capacitor/filesystem/dist/esm/definitions.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Directory": () => (/* binding */ Directory),
/* harmony export */   "Encoding": () => (/* binding */ Encoding),
/* harmony export */   "FilesystemDirectory": () => (/* binding */ FilesystemDirectory),
/* harmony export */   "FilesystemEncoding": () => (/* binding */ FilesystemEncoding)
/* harmony export */ });
var Directory;
(function (Directory) {
    /**
     * The Documents directory
     * On iOS it's the app's documents directory.
     * Use this directory to store user-generated content.
     * On Android it's the Public Documents folder, so it's accessible from other apps.
     * It's not accesible on Android 10 unless the app enables legacy External Storage
     * by adding `android:requestLegacyExternalStorage="true"` in the `application` tag
     * in the `AndroidManifest.xml`.
     * It's not accesible on Android 11 or newer.
     *
     * @since 1.0.0
     */
    Directory["Documents"] = "DOCUMENTS";
    /**
     * The Data directory
     * On iOS it will use the Documents directory.
     * On Android it's the directory holding application files.
     * Files will be deleted when the application is uninstalled.
     *
     * @since 1.0.0
     */
    Directory["Data"] = "DATA";
    /**
     * The Library directory
     * On iOS it will use the Library directory.
     * On Android it's the directory holding application files.
     * Files will be deleted when the application is uninstalled.
     *
     * @since 1.1.0
     */
    Directory["Library"] = "LIBRARY";
    /**
     * The Cache directory
     * Can be deleted in cases of low memory, so use this directory to write app-specific files
     * that your app can re-create easily.
     *
     * @since 1.0.0
     */
    Directory["Cache"] = "CACHE";
    /**
     * The external directory
     * On iOS it will use the Documents directory
     * On Android it's the directory on the primary shared/external
     * storage device where the application can place persistent files it owns.
     * These files are internal to the applications, and not typically visible
     * to the user as media.
     * Files will be deleted when the application is uninstalled.
     *
     * @since 1.0.0
     */
    Directory["External"] = "EXTERNAL";
    /**
     * The external storage directory
     * On iOS it will use the Documents directory
     * On Android it's the primary shared/external storage directory.
     * It's not accesible on Android 10 unless the app enables legacy External Storage
     * by adding `android:requestLegacyExternalStorage="true"` in the `application` tag
     * in the `AndroidManifest.xml`.
     * It's not accesible on Android 11 or newer.
     *
     * @since 1.0.0
     */
    Directory["ExternalStorage"] = "EXTERNAL_STORAGE";
})(Directory || (Directory = {}));
var Encoding;
(function (Encoding) {
    /**
     * Eight-bit UCS Transformation Format
     *
     * @since 1.0.0
     */
    Encoding["UTF8"] = "utf8";
    /**
     * Seven-bit ASCII, a.k.a. ISO646-US, a.k.a. the Basic Latin block of the
     * Unicode character set
     * This encoding is only supported on Android.
     *
     * @since 1.0.0
     */
    Encoding["ASCII"] = "ascii";
    /**
     * Sixteen-bit UCS Transformation Format, byte order identified by an
     * optional byte-order mark
     * This encoding is only supported on Android.
     *
     * @since 1.0.0
     */
    Encoding["UTF16"] = "utf16";
})(Encoding || (Encoding = {}));
/**
 * @deprecated Use `Directory`.
 * @since 1.0.0
 */
const FilesystemDirectory = Directory;
/**
 * @deprecated Use `Encoding`.
 * @since 1.0.0
 */
const FilesystemEncoding = Encoding;


/***/ }),

/***/ 91662:
/*!**************************************************************!*\
  !*** ./node_modules/@capacitor/filesystem/dist/esm/index.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Directory": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.Directory),
/* harmony export */   "Encoding": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.Encoding),
/* harmony export */   "FilesystemDirectory": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.FilesystemDirectory),
/* harmony export */   "FilesystemEncoding": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.FilesystemEncoding),
/* harmony export */   "Filesystem": () => (/* binding */ Filesystem)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 26549);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 93568);

const Filesystem = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('Filesystem', {
    web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_filesystem_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 64046)).then(m => new m.FilesystemWeb()),
});




/***/ }),

/***/ 72047:
/*!**********************************************************!*\
  !*** ./src/app/pages/config/config.page.scss?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

module.exports = ".title {\n  font-size: 12px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbmZpZy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxlQUFBO0FBQ0oiLCJmaWxlIjoiY29uZmlnLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi50aXRsZXtcbiAgICBmb250LXNpemU6IDEycHg7XG59Il19 */";

/***/ }),

/***/ 56029:
/*!**********************************************************!*\
  !*** ./src/app/pages/config/config.page.html?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n    <ion-item-group>\n        \n        <ion-item-divider>\n            <ion-label>Sincronizar Catalogos</ion-label>\n        </ion-item-divider>\n        <app-loading [show]=\"busy\" [text]=\"catalogMessage\"></app-loading>\n        <div *ngIf=\"!busy\" style=\"text-align: center;\">\n            <ion-button (click)=\"sincronizarTodos()\">Sincronizar Todos</ion-button>\n        </div>\n        <div *ngFor=\"let cItem of catalogService.catalogs\">\n            <app-sync-catalogs  *ngIf=\"cItem.ver\" [catalog]=\"cItem\"></app-sync-catalogs>\n        </div>\n        <div *ngIf=\"esPerfilBodega || esPerfilVentas\">\n            <ion-item-divider >\n                <ion-label>Configuraciones Etiquetas</ion-label>\n            </ion-item-divider>\n            <ion-item>\n                <ion-label position=\"floating\">Ancho Etiqueta:</ion-label>\n                <ion-input [(ngModel)]=\"configEtiqueta.ancho\"></ion-input>\n            </ion-item>\n            <ion-item *ngIf=\"esPerfilBodega\">\n                <ion-label position=\"floating\">Alto Etiqueta:</ion-label>\n                <ion-input [(ngModel)]=\"configEtiqueta.alto\"></ion-input>\n            </ion-item>\n            <ion-item *ngIf=\"esPerfilBodega\">\n                <ion-label position=\"floating\">Espaciado Superior:</ion-label>\n                <ion-input [(ngModel)]=\"configEtiqueta.top\"></ion-input>\n            </ion-item>\n            <ion-item *ngIf=\"esPerfilBodega\">\n                <ion-label position=\"floating\">Espaciado Izquierdo:</ion-label>\n                <ion-input [(ngModel)]=\"configEtiqueta.left\"></ion-input>\n            </ion-item>\n            <div style=\"text-align: center;\">\n                <ion-button fill=\"outline\" (click)=\"guardarConfigBodega()\">Guardar Configuración</ion-button>\n            </div>\n        </div>\n        <ion-item-divider>\n          <ion-label>Acerca de </ion-label>\n        </ion-item-divider>\n        <table align=\"center\">\n            <tr>\n                <td class=\"title\" style=\"padding-top: 15px;\" align=\"center\">\n                    <h6>Versión: 3.6.1 (17 nov 2026)</h6>\n                </td>\n            </tr>\n            <tr>\n                <td class=\"title\" style=\"padding-top: 10px; padding-bottom: 10px\" align=\"center\">Desarrollado por:</td>\n            </tr>\n            <tr>\n                <td align=\"center\">\n                    <img style=\"width: 80px;\" src=\"../../../assets/img/techtools.svg\">\n                </td>\n            </tr>\n            <tr>\n                <td class=\"title\" style=\"padding-bottom: 10px\" align=\"center\">\n                    <a target=\"blank\" href=\"https://techtoolsec.com\">https://techtoolsec.com</a>\n                </td>\n            </tr>\n        </table>\n        <app-config-vendor></app-config-vendor>\n        \n        <div *ngIf=\"!esPerfilBodega\">\n            <ion-item-divider>\n                <ion-label>Copia de Seguridad</ion-label>\n            </ion-item-divider>\n            <div style=\"text-align: center; padding: 15px 10px 25px 10px;\">\n                <ion-button (click)=\"exportarDatos()\" [disabled]=\"exportando\">\n                    <ion-spinner *ngIf=\"exportando\" name=\"crescent\"></ion-spinner>\n                    <ion-icon *ngIf=\"!exportando\" slot=\"start\" name=\"download-outline\"></ion-icon>\n                    {{ exportando ? 'Exportando...' : 'Exportar Datos' }}\n                </ion-button>\n                <p style=\"font-size: 12px; color: var(--ion-color-medium, #666); margin-top: 8px;\">\n                    Descarga en formato JSON los pedidos y cobros pendientes de sincronizar\n                </p>\n            </div>\n        </div>\n    </ion-item-group>\n</ion-content>\n    \n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_config_config_module_ts.js.map