(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["main"],{

/***/ 90158:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppRoutingModule": () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 52816);



const routes = [
    {
        path: 'first-login',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_first-login_first-login_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/first-login/first-login.module */ 430)).then(m => m.FirstLoginPageModule)
    },
    {
        path: '',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_tabs_tabs_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./tabs/tabs.module */ 15564)).then(m => m.TabsPageModule)
    },
    {
        path: 'client',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_client_client_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/client/client.module */ 54373)).then(m => m.ClientPageModule)
    },
    {
        path: 'home',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_home_home_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/home/home.module */ 57994)).then(m => m.HomePageModule)
    },
    {
        path: 'notification',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_notification_notification_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/notification/notification.module */ 89770)).then(m => m.NotificationPageModule)
    },
    {
        path: 'header',
        loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./components/header/header.component */ 43646)).then(m => m.HeaderComponent)
    },
    {
        path: 'order',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_ventas_order_order_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/ventas/order/order.module */ 99755)).then(m => m.OrderPageModule)
    },
    {
        path: 'config',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_capacitor_core_dist_index_js"), __webpack_require__.e("src_app_pages_config_config_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/config/config.module */ 87564)).then(m => m.ConfigPageModule)
    },
    {
        path: 'cartera',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_ventas_cartera_cartera_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/ventas/cartera/cartera.module */ 82584)).then(m => m.CarteraPageModule)
    },
    {
        path: 'sync-catalogs',
        loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/configPages/sync-catalogs/sync-catalogs.module */ 1825)).then(m => m.SyncCatalogsPageModule)
    },
    {
        path: 'order-report',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_reports_order-report_order-report_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/reports/order-report/order-report.module */ 52277)).then(m => m.OrderReportPageModule)
    },
    {
        path: 'login',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_login_login_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/login/login.module */ 21053)).then(m => m.LoginPageModule)
    },
    {
        path: 'product',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_ventas_product_product_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/ventas/product/product.module */ 77344)).then(m => m.ProductPageModule)
    },
    {
        path: 'cartera-total',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_reports_cartera-total_cartera-total_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/reports/cartera-total/cartera-total.module */ 39158)).then(m => m.CarteraTotalPageModule)
    },
    {
        path: 'pago',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("default-node_modules_capacitor_core_dist_index_js"), __webpack_require__.e("src_app_pages_ventas_pago_pago_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/ventas/pago/pago.module */ 96578)).then(m => m.PagoPageModule)
    },
    {
        path: 'reacciones',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("src_app_pages_reacciones_reacciones_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/reacciones/reacciones.module */ 42436)).then(m => m.ReaccionesPageModule)
    },
    {
        path: 'entrada-mercancia-compra',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_EntradaMercancia_entrada-mercancia-compra_entrada-mercancia-compra_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra.module */ 49021)).then(m => m.EntradaMercanciaCompraPageModule)
    },
    {
        path: 'registro-em',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts"), __webpack_require__.e("default-src_app_pages_bodega_EntradaMercancia_registro-em_registro-em-routing_module_ts"), __webpack_require__.e("src_app_pages_bodega_EntradaMercancia_registro-em_registro-em_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/EntradaMercancia/registro-em/registro-em.module */ 80186)).then(m => m.RegistroEMPageModule)
    },
    {
        path: 'print-qr-em',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_print-qr-em_print-qr-em_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/print-qr-em/print-qr-em.module */ 96927)).then(m => m.PrintQrEMPageModule)
    },
    {
        path: 'listado-em',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_ImprimirQR_EM_listado-em_listado-em_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/ImprimirQR_EM/listado-em/listado-em.module */ 7276)).then(m => m.ListadoEMPageModule)
    },
    {
        path: 'printer',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_printer_printer_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/printer/printer.module */ 10029)).then(m => m.PrinterPageModule)
    },
    {
        path: 'mover-articulo',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_pages_bodega_mover-articulo_mover-articulo-routing_module_ts"), __webpack_require__.e("src_app_pages_bodega_mover-articulo_mover-articulo_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/mover-articulo/mover-articulo.module */ 25436)).then(m => m.MoverArticuloPageModule)
    },
    {
        path: 'picking-produccion',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_picking-produccion_picking-produccion_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/picking-produccion/picking-produccion.module */ 84082)).then(m => m.PickingProduccionPageModule)
    },
    {
        path: 'tipo-em',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_ImprimirQR_EM_tipo-em_tipo-em_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/ImprimirQR_EM/tipo-em/tipo-em.module */ 98101)).then(m => m.TipoEMPageModule)
    },
    {
        path: 'listado-em-por-articulo',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_ImprimirQR_EM_listado-em-por-articulo_listado-em-por-articulo_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo.module */ 75892)).then(m => m.ListadoEmPorArticuloPageModule)
    },
    {
        path: 'escoger-tipo-em',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_EntradaMercancia_escoger-tipo-em_escoger-tipo-em_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em.module */ 82781)).then(m => m.EscogerTipoEMPageModule)
    },
    {
        path: 'em-factura-reserva-compra',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_EntradaMercancia_em-factura-reserva-compra_em-factura-reserva-compra_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra.module */ 26338)).then(m => m.EMFacturaReservaCompraPageModule)
    },
    {
        path: 'visita',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_pages_vmf_visita_visita-routing_module_ts"), __webpack_require__.e("src_app_pages_vmf_visita_visita_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/vmf/visita/visita.module */ 67668)).then(m => m.VisitaPageModule)
    },
    {
        path: 'registro-vm',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_capacitor_core_dist_index_js"), __webpack_require__.e("default-src_app_pages_vmf_visita_registro-vm_registro-vm-routing_module_ts"), __webpack_require__.e("src_app_pages_vmf_visita_registro-vm_registro-vm_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/vmf/visita/registro-vm/registro-vm.module */ 48448)).then(m => m.RegistroVMPageModule)
    },
    {
        path: 'pedido',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("default-src_app_pages_vmf_pedido_pedido-routing_module_ts"), __webpack_require__.e("src_app_pages_vmf_pedido_pedido_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/vmf/pedido/pedido.module */ 76742)).then(m => m.PedidoPageModule)
    },
    {
        path: 'vmf-reportes',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_vmf-reportes_vmf-reportes_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/vmf/vmf-reportes/vmf-reportes.module */ 94255)).then(m => m.VmfReportesPageModule)
    },
    {
        path: 'splash',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_splash_splash_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/splash/splash.module */ 71203)).then(m => m.SplashPageModule)
    },
    {
        path: 'contenedor-ficheros',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_componentes_contenedor-ficheros_contenedor-ficheros_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/vmf/componentes/contenedor-ficheros/contenedor-ficheros.module */ 899)).then(m => m.ContenedorFicherosPageModule)
    },
    {
        path: 'ficheros',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_ficheros_ficheros_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/vmf/ficheros/ficheros.module */ 90847)).then(m => m.FicherosPageModule)
    },
    {
        path: 'rpt-pagos-efectivo',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_ventas_reportes_rpt-pagos-efectivo_rpt-pagos-efectivo_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo.module */ 48322)).then(m => m.RptPagosEfectivoPageModule)
    },
    {
        path: 'mover-articulo-de-pesaje',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_mover-articulo-de-pesaje_mover-articulo-de-pesaje_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje.module */ 19600)).then(m => m.MoverArticuloDePesajePageModule)
    },
    {
        path: 'read-qr',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_bodega_read-qr_read-qr_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/bodega/read-qr/read-qr.module */ 43689)).then(m => m.ReadQrPageModule)
    }
];
let AppRoutingModule = class AppRoutingModule {
};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
        imports: [
            _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forRoot(routes, {
                preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_2__.PreloadAllModules,
                useHash: true,
            })
        ],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
    })
], AppRoutingModule);



/***/ }),

/***/ 55041:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppComponent": () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.component.html?ngResource */ 33383);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component.scss?ngResource */ 79259);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _ionic_native_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/splash-screen/ngx */ 16618);
/* harmony import */ var _ionic_native_status_bar_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/status-bar/ngx */ 68);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _services_orderServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./services/orderServices */ 30891);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 59151);
/* harmony import */ var _services_headerServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./services/headerServices */ 55493);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils/configUtils */ 52196);












let AppComponent = class AppComponent {
    constructor(platform, splashScreen, statusBar, router, route, orderService, headerServices) {
        this.platform = platform;
        this.splashScreen = splashScreen;
        this.statusBar = statusBar;
        this.router = router;
        this.route = route;
        this.orderService = orderService;
        this.headerServices = headerServices;
        this.online = false;
        this.statusMessage = null;
        this.esBddPruebas = false;
        this.mostrarHeader = true;
        this._isGoingBack = false;
        var tmp = performance.getEntriesByType("navigation")[0];
        console.log(tmp.type);
        //cuando se está desarrollando cada que se hace un cambio se actualiza la página y toca manualmente ir al login
        // con esto, se automatiza este proceso
        /*if(tmp.type=='reload'){
          this.router.navigateByUrl('login');
        }*/
        this.headerServices.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/splash' || pageUrl == '/login')
                this.mostrarHeader = false;
            else
                this.mostrarHeader = true;
        });
        this.headerServices.onViewBackButtonChange().subscribe(ver => {
            this.viewBackButton = ver;
        });
        this.initializeApp();
        this.initNavigation();
        this.viewBackButton = false;
        this.orderService.onShowStatusMessage().subscribe(msg => this.statusMessage = msg);
        this.checkSiEsBddPruebas();
    }
    checkSiEsBddPruebas() {
        var url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_6__.ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo');
        if (url)
            this.esBddPruebas = (url.includes('test') || url.includes('localhost'));
    }
    initNavigation() {
        this._routeHistory = [];
        this.router.events
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.filter)(event => event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_8__.NavigationEnd))
            .subscribe((event) => {
            this._setURLs(event);
        });
    }
    //se dispara cada que se cambia de página
    // se oculta el botón de 'atras' cuando la página está en el arreglo pagesToHideBackButton
    _setURLs(event) {
        const pagesToHideBackButton = [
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
        }
        else if (tempUrl && tempUrl !== '/' && tempUrl !== '' && tempUrl !== nextUrl) {
            this._routeHistory.push(tempUrl);
        }
        if (bloquedPage) {
            this._routeHistory = [];
        }
        this._currentUrl = nextUrl;
        this._previousUrl = this._routeHistory.length > 0 ? this._routeHistory[this._routeHistory.length - 1] : null;
        this.changePageTitle(this._currentUrl);
        if (pageName != '') {
            this.viewBackButton = (!bloquedPage);
        }
        else { // porque siempre que se cambia de página primero pasa por la pagina vacía
            if (!this.redirectedTologin) {
                this.redirectedTologin = true;
                this.router.navigateByUrl('login');
            }
        }
        this.paddingTitle = (this.viewBackButton) ? '40px' : '70px';
    }
    changePageTitle(pageUrl) {
        const me = this.headerServices.getPageTitle(pageUrl);
        this.appTitle = me.titulo;
        this.appSubTitle = me.subtitulo;
    }
    getPageName(url) {
        if (url) {
            let matrix = url.split('/');
            if (matrix.length > 0)
                return matrix[matrix.length - 1];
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
    myGoBack() {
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
        }
        else {
            this.router.navigateByUrl('/tabs/home');
        }
    }
};
AppComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.Platform },
    { type: _ionic_native_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_2__.SplashScreen },
    { type: _ionic_native_status_bar_ngx__WEBPACK_IMPORTED_MODULE_3__.StatusBar },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.ActivatedRoute },
    { type: _services_orderServices__WEBPACK_IMPORTED_MODULE_4__.OrderServices },
    { type: _services_headerServices__WEBPACK_IMPORTED_MODULE_5__.HeaderServices }
];
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-root',
        template: _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], AppComponent);



/***/ }),

/***/ 36747:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppModule": () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! @angular/platform-browser */ 50318);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_58__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_56__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _ionic_native_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ionic-native/splash-screen/ngx */ 16618);
/* harmony import */ var _ionic_native_status_bar_ngx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic-native/status-bar/ngx */ 68);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app-routing.module */ 90158);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app.component */ 55041);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 33532);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_57__ = __webpack_require__(/*! @ionic/storage-angular */ 65640);
/* harmony import */ var _services_networkServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./services/networkServices */ 60404);
/* harmony import */ var _components_header_header_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/header/header.component */ 43646);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _services_clientServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./services/clientServices */ 94117);
/* harmony import */ var _services_storageService__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./services/storageService */ 75532);
/* harmony import */ var _services_orderServices__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./services/orderServices */ 30891);
/* harmony import */ var _utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./utils/stringUtils */ 93277);
/* harmony import */ var _utils_numberUtils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils/numberUtils */ 35508);
/* harmony import */ var _services_headerServices__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./services/headerServices */ 55493);
/* harmony import */ var _services_notificationServices__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./services/notificationServices */ 58600);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _services_userServices__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./services/userServices */ 48048);
/* harmony import */ var _services_catalogServices__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./services/catalogServices */ 32881);
/* harmony import */ var _services_tabServices__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./services/tabServices */ 30884);
/* harmony import */ var _services_pagoServices__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./services/pagoServices */ 67225);
/* harmony import */ var _services_carteraServices__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./services/carteraServices */ 3857);
/* harmony import */ var _utils_objectUtils__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./utils/objectUtils */ 7564);
/* harmony import */ var _services_reaccionServices__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./services/reaccionServices */ 78765);
/* harmony import */ var _services_loginServices__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./services/loginServices */ 91581);
/* harmony import */ var _components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./components/client-info/client-info.module */ 3842);
/* harmony import */ var _components_loading_loading_module__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./components/loading/loading.module */ 39017);
/* harmony import */ var _components_pago_item_pago_item_module__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./components/pago-item/pago-item.module */ 89991);
/* harmony import */ var _pages_configPages_config_vendor_config_vendor_module__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./pages/configPages/config-vendor/config-vendor.module */ 27698);
/* harmony import */ var _pages_configPages_sync_catalogs_sync_catalogs_module__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./pages/configPages/sync-catalogs/sync-catalogs.module */ 1825);
/* harmony import */ var _services_bodegaServices__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./services/bodegaServices */ 39369);
/* harmony import */ var _awesome_cordova_plugins_printer_ngx__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @awesome-cordova-plugins/printer/ngx */ 68509);
/* harmony import */ var angularx_qrcode__WEBPACK_IMPORTED_MODULE_55__ = __webpack_require__(/*! angularx-qrcode */ 49876);
/* harmony import */ var _services_printServices__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./services/printServices */ 70453);
/* harmony import */ var _pipes_safePipe__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./pipes/safePipe */ 25974);
/* harmony import */ var _awesome_cordova_plugins_location_accuracy_ngx__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @awesome-cordova-plugins/location-accuracy/ngx */ 59427);
/* harmony import */ var _services_solicitudTrasladoService__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./services/solicitudTrasladoService */ 42091);
/* harmony import */ var _pages_bodega_picking_produccion_procesar_picking_produccion_picking_lote_picking_lote_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./pages/bodega/picking-produccion/procesar-picking-produccion/picking-lote/picking-lote.component */ 73845);
/* harmony import */ var _pages_bodega_picking_produccion_campania_ofs_modal_campania_ofs_modal_component__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./pages/bodega/picking-produccion/campania-ofs-modal/campania-ofs-modal.component */ 93266);
/* harmony import */ var _services_pickingServices__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./services/pickingServices */ 21316);
/* harmony import */ var _components_busca_bodega_busca_bodega_component__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./components/busca-bodega/busca-bodega.component */ 3393);
/* harmony import */ var _services_socioNegocioServices__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./services/socioNegocioServices */ 14374);
/* harmony import */ var _pages_bodega_EntradaMercancia_escoger_doc_origen_escoger_doc_origen_component__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./pages/bodega/EntradaMercancia/escoger-doc-origen/escoger-doc-origen.component */ 97026);
/* harmony import */ var _components_product_info_product_info_component__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./components/product-info/product-info.component */ 9346);
/* harmony import */ var _services_medicoServices__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ./services/medicoServices */ 78539);
/* harmony import */ var _services_visitaServices__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ./services/visitaServices */ 92444);
/* harmony import */ var _services_representanteServices__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ./services/representanteServices */ 92857);
/* harmony import */ var _services_pedidoServices__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ./services/pedidoServices */ 30265);
/* harmony import */ var _components_progress_kpi_progress_kpi_component__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ./components/progress-kpi/progress-kpi.component */ 82852);
/* harmony import */ var _pages_vmf_componentes_fichero_fichero_component__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ./pages/vmf/componentes/fichero/fichero.component */ 57214);
/* harmony import */ var _services_configServices__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ./services/configServices */ 78042);
/* harmony import */ var _services_vendedorNegocioServices__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ./services/vendedorNegocioServices */ 49829);
/* harmony import */ var _services_signalrServices__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! ./services/signalrServices */ 28671);
/* harmony import */ var _pages_bodega_read_qr_read_qr_page__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! ./pages/bodega/read-qr/read-qr.page */ 87442);



























































let AppModule = class AppModule {
};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_50__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_51__.NgModule)({
        declarations: [
            _app_component__WEBPACK_IMPORTED_MODULE_3__.AppComponent,
            _components_header_header_component__WEBPACK_IMPORTED_MODULE_6__.HeaderComponent,
            _pipes_safePipe__WEBPACK_IMPORTED_MODULE_30__.SafePipe,
            _pages_bodega_picking_produccion_procesar_picking_produccion_picking_lote_picking_lote_component__WEBPACK_IMPORTED_MODULE_33__.PickingLoteComponent,
            _pages_bodega_picking_produccion_campania_ofs_modal_campania_ofs_modal_component__WEBPACK_IMPORTED_MODULE_34__.CampaniaOfsModalComponent,
            _components_product_info_product_info_component__WEBPACK_IMPORTED_MODULE_39__.ProductInfoComponent,
            _components_busca_bodega_busca_bodega_component__WEBPACK_IMPORTED_MODULE_36__.BuscaBodegaComponent,
            _pages_vmf_componentes_fichero_fichero_component__WEBPACK_IMPORTED_MODULE_45__.FicheroComponent,
            _pages_bodega_EntradaMercancia_escoger_doc_origen_escoger_doc_origen_component__WEBPACK_IMPORTED_MODULE_38__.EscogerDocOrigenComponent,
            _components_progress_kpi_progress_kpi_component__WEBPACK_IMPORTED_MODULE_44__.ProgressKpiComponent,
            //SearchComboComponent,
            _pages_bodega_read_qr_read_qr_page__WEBPACK_IMPORTED_MODULE_49__.ReadQrPage
        ],
        entryComponents: [],
        imports: [
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_52__.BrowserModule,
            _angular_common_http__WEBPACK_IMPORTED_MODULE_53__.HttpClientModule,
            _components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_22__.ClientInfoModule,
            _components_loading_loading_module__WEBPACK_IMPORTED_MODULE_23__.LoadingModule,
            _components_pago_item_pago_item_module__WEBPACK_IMPORTED_MODULE_24__.PagoItemModule,
            _pages_configPages_config_vendor_config_vendor_module__WEBPACK_IMPORTED_MODULE_25__.ConfigVendorPageModule,
            _pages_configPages_sync_catalogs_sync_catalogs_module__WEBPACK_IMPORTED_MODULE_26__.SyncCatalogsPageModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_54__.FormsModule,
            angularx_qrcode__WEBPACK_IMPORTED_MODULE_55__.QRCodeModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_54__.ReactiveFormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_56__.IonicModule.forRoot(),
            _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_57__.IonicStorageModule.forRoot(),
            _app_routing_module__WEBPACK_IMPORTED_MODULE_2__.AppRoutingModule
        ],
        exports: [
            _pipes_safePipe__WEBPACK_IMPORTED_MODULE_30__.SafePipe
        ],
        providers: [
            _ionic_native_status_bar_ngx__WEBPACK_IMPORTED_MODULE_1__.StatusBar,
            _ionic_native_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_0__.SplashScreen,
            _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network,
            { provide: _angular_router__WEBPACK_IMPORTED_MODULE_58__.RouteReuseStrategy, useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_56__.IonicRouteStrategy },
            _services_networkServices__WEBPACK_IMPORTED_MODULE_5__.NetworkServices,
            _services_clientServices__WEBPACK_IMPORTED_MODULE_7__.ClientServices,
            _services_storageService__WEBPACK_IMPORTED_MODULE_8__.StorageServices,
            _services_orderServices__WEBPACK_IMPORTED_MODULE_9__.OrderServices,
            _utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__.StringUtils,
            _services_headerServices__WEBPACK_IMPORTED_MODULE_12__.HeaderServices,
            _services_notificationServices__WEBPACK_IMPORTED_MODULE_13__.NotificationServices,
            _services_userServices__WEBPACK_IMPORTED_MODULE_14__.UserServices,
            _services_catalogServices__WEBPACK_IMPORTED_MODULE_15__.CatalogServices,
            _services_tabServices__WEBPACK_IMPORTED_MODULE_16__.TabServices,
            _services_pagoServices__WEBPACK_IMPORTED_MODULE_17__.PagoServices,
            _utils_numberUtils__WEBPACK_IMPORTED_MODULE_11__.NumberUtils,
            _utils_objectUtils__WEBPACK_IMPORTED_MODULE_19__.ObjectUtils,
            _services_carteraServices__WEBPACK_IMPORTED_MODULE_18__.CarteraServices,
            _services_reaccionServices__WEBPACK_IMPORTED_MODULE_20__.ReaccionServices,
            _services_solicitudTrasladoService__WEBPACK_IMPORTED_MODULE_32__.SolicitudTrasladoServices,
            _services_loginServices__WEBPACK_IMPORTED_MODULE_21__.LoginServices,
            _services_bodegaServices__WEBPACK_IMPORTED_MODULE_27__.BodegaServices,
            _services_printServices__WEBPACK_IMPORTED_MODULE_29__.PrintServices,
            _awesome_cordova_plugins_location_accuracy_ngx__WEBPACK_IMPORTED_MODULE_31__.LocationAccuracy,
            _awesome_cordova_plugins_printer_ngx__WEBPACK_IMPORTED_MODULE_28__.Printer,
            _services_pickingServices__WEBPACK_IMPORTED_MODULE_35__.PickingServices,
            _services_socioNegocioServices__WEBPACK_IMPORTED_MODULE_37__.SocioNegocioServices,
            _services_medicoServices__WEBPACK_IMPORTED_MODULE_40__.MedicoServices,
            _services_visitaServices__WEBPACK_IMPORTED_MODULE_41__.VisitaServices,
            _services_representanteServices__WEBPACK_IMPORTED_MODULE_42__.RepresentanteServices,
            _services_pedidoServices__WEBPACK_IMPORTED_MODULE_43__.PedidoServices,
            _services_configServices__WEBPACK_IMPORTED_MODULE_46__.ConfigServices,
            _services_vendedorNegocioServices__WEBPACK_IMPORTED_MODULE_47__.VendedorServices,
            _services_signalrServices__WEBPACK_IMPORTED_MODULE_48__.SignalRService,
        ],
        bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_3__.AppComponent]
    })
], AppModule);



/***/ }),

/***/ 3393:
/*!*******************************************************************!*\
  !*** ./src/app/components/busca-bodega/busca-bodega.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BuscaBodegaComponent": () => (/* binding */ BuscaBodegaComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _busca_bodega_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./busca-bodega.component.html?ngResource */ 91163);
/* harmony import */ var _busca_bodega_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./busca-bodega.component.scss?ngResource */ 53878);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);





let BuscaBodegaComponent = class BuscaBodegaComponent {
    constructor(catalogService) {
        this.catalogService = catalogService;
        this.bodegaChange = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.bodegas = [];
    }
    get bodega() {
        return this._bodega;
    }
    set bodega(value) {
        if (!value)
            return;
        if (this._bodega && this._bodega.name && value.name && (this._bodega.name == value.name))
            return;
        this._bodega = value;
        console.log(value);
        console.log('emit');
        this.bodegaChange.emit(value);
    }
    ngOnInit() {
        this.setCatalogoBodega();
    }
    onBodegaChange(bodega) {
        this.bodega = bodega;
    }
    setCatalogoBodega() {
        var catalogName = this.conUbicaciones ? 'bodegasConUbicaciones' : 'bodegas';
        let me = this.catalogService.getCatalogByName(catalogName);
        if (me && me.Error) {
            console.log('Error: catalogo bodegas ' + me.Error);
        }
        else {
            me.Bodegas.forEach(bodega => {
                this.bodegas.push({
                    "name": bodega
                });
            });
        }
    }
};
BuscaBodegaComponent.ctorParameters = () => [
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices }
];
BuscaBodegaComponent.propDecorators = {
    bodega: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    bodegaChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }],
    label: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    conUbicaciones: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }]
};
BuscaBodegaComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-busca-bodega',
        template: _busca_bodega_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_busca_bodega_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], BuscaBodegaComponent);



/***/ }),

/***/ 99372:
/*!*****************************************************************!*\
  !*** ./src/app/components/client-info/client-info.component.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClientInfoComponent": () => (/* binding */ ClientInfoComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _client_info_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./client-info.component.html?ngResource */ 81537);
/* harmony import */ var _client_info_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./client-info.component.scss?ngResource */ 10996);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);




let ClientInfoComponent = class ClientInfoComponent {
    constructor() { }
    ngOnInit() {
        this.showDetailInfo = false;
    }
    showDetail() {
        this.showDetailInfo = !this.showDetailInfo;
    }
};
ClientInfoComponent.ctorParameters = () => [];
ClientInfoComponent.propDecorators = {
    client: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    showDetailInfo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }]
};
ClientInfoComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
        selector: 'app-client-info',
        template: _client_info_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_client_info_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ClientInfoComponent);



/***/ }),

/***/ 3842:
/*!**************************************************************!*\
  !*** ./src/app/components/client-info/client-info.module.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClientInfoModule": () => (/* binding */ ClientInfoModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _client_info_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./client-info.component */ 99372);





let ClientInfoModule = class ClientInfoModule {
};
ClientInfoModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        declarations: [
            _client_info_component__WEBPACK_IMPORTED_MODULE_0__.ClientInfoComponent,
        ],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule.forRoot(),
        ],
        exports: [
            _client_info_component__WEBPACK_IMPORTED_MODULE_0__.ClientInfoComponent,
        ]
    })
], ClientInfoModule);



/***/ }),

/***/ 43646:
/*!*******************************************************!*\
  !*** ./src/app/components/header/header.component.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HeaderComponent": () => (/* binding */ HeaderComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _header_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header.component.html?ngResource */ 2011);
/* harmony import */ var _header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./header.component.scss?ngResource */ 75413);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_networkServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/networkServices */ 60404);





let HeaderComponent = class HeaderComponent {
    constructor(ns) {
        ns.onNetworkChange().subscribe(online => this.online = online);
    }
    ngOnInit() { }
};
HeaderComponent.ctorParameters = () => [
    { type: src_app_services_networkServices__WEBPACK_IMPORTED_MODULE_2__.NetworkServices }
];
HeaderComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-header',
        template: _header_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], HeaderComponent);



/***/ }),

/***/ 51594:
/*!*********************************************************!*\
  !*** ./src/app/components/loading/loading.component.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoadingComponent": () => (/* binding */ LoadingComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _loading_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loading.component.html?ngResource */ 95622);
/* harmony import */ var _loading_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./loading.component.scss?ngResource */ 48638);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);




let LoadingComponent = class LoadingComponent {
    constructor() { }
    ngOnInit() { }
};
LoadingComponent.ctorParameters = () => [];
LoadingComponent.propDecorators = {
    show: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    text: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }]
};
LoadingComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
        selector: 'app-loading',
        template: _loading_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_loading_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], LoadingComponent);



/***/ }),

/***/ 39017:
/*!******************************************************!*\
  !*** ./src/app/components/loading/loading.module.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoadingModule": () => (/* binding */ LoadingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _loading_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loading.component */ 51594);





let LoadingModule = class LoadingModule {
};
LoadingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        declarations: [
            _loading_component__WEBPACK_IMPORTED_MODULE_0__.LoadingComponent,
        ],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule.forRoot(),
        ],
        exports: [
            _loading_component__WEBPACK_IMPORTED_MODULE_0__.LoadingComponent,
        ]
    })
], LoadingModule);



/***/ }),

/***/ 45345:
/*!*************************************************************!*\
  !*** ./src/app/components/pago-item/pago-item.component.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PagoItemComponent": () => (/* binding */ PagoItemComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _pago_item_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pago-item.component.html?ngResource */ 65301);
/* harmony import */ var _pago_item_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pago-item.component.scss?ngResource */ 73985);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/utils/numberUtils */ 35508);





let PagoItemComponent = class PagoItemComponent {
    constructor() { }
    ngOnInit() { }
    transform(value) {
        return src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_2__.NumberUtils.transform(value);
    }
};
PagoItemComponent.ctorParameters = () => [];
PagoItemComponent.propDecorators = {
    doc: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }]
};
PagoItemComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-pago-item',
        template: _pago_item_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_pago_item_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PagoItemComponent);



/***/ }),

/***/ 89991:
/*!**********************************************************!*\
  !*** ./src/app/components/pago-item/pago-item.module.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PagoItemModule": () => (/* binding */ PagoItemModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _pago_item_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pago-item.component */ 45345);





let PagoItemModule = class PagoItemModule {
};
PagoItemModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        declarations: [
            _pago_item_component__WEBPACK_IMPORTED_MODULE_0__.PagoItemComponent,
        ],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule.forRoot(),
        ],
        exports: [
            _pago_item_component__WEBPACK_IMPORTED_MODULE_0__.PagoItemComponent,
        ]
    })
], PagoItemModule);



/***/ }),

/***/ 9346:
/*!*******************************************************************!*\
  !*** ./src/app/components/product-info/product-info.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProductInfoComponent": () => (/* binding */ ProductInfoComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _product_info_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./product-info.component.html?ngResource */ 88219);
/* harmony import */ var _product_info_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./product-info.component.scss?ngResource */ 77790);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/orderServices */ 30891);










let ProductInfoComponent = class ProductInfoComponent extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(a, cs, catalogService, orderService, headerService) {
        super(a);
        this.cs = cs;
        this.onProductSelected = new _angular_core__WEBPACK_IMPORTED_MODULE_7__.EventEmitter();
        this.clearSelectedProduct = false;
        this.products = [];
        this.productsResp = [];
        this.showList = false;
        this.products = catalogService.getCatalogByName('products');
        console.log(this.products);
        catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'products') {
                this.products = catalogService.getCatalogByName('products');
            }
        });
        this.showList = true;
        orderService.onSendOrderToEdit().subscribe(me => {
            this.showList = false;
            console.log("editando orden");
        });
        headerService.onPageChanged().subscribe(page => {
            if (page == '/tabs/product' && this.product) {
                this.setPrice();
            }
        });
    }
    ngOnInit() { }
    selectProduct(product) {
        this.setPrice();
        this.onProductSelected.emit(product);
    }
    setPrice() {
        if (this.product && this.product.prices && this.cs.selectedClient) {
            const priceObj = this.product.prices.filter(p => p.id == this.cs.selectedClient.priceListId).shift();
            if (!priceObj) {
                this.porcentajeDescFin = 0;
                this.show("El cliente no tiene asignado lista de precio para este producto");
                return;
            }
            else {
                this.product.priceListName = priceObj.priceList;
                this.product.priceList = priceObj.price;
                this.porcentajeDescFin = this.cs.selectedClient.porcentajeDescuentoFinanciero;
                if (this.porcentajeDescFin) {
                    const descuentoFinanciero = priceObj.price * (this.porcentajeDescFin / 100);
                    this.product.price = priceObj.price - descuentoFinanciero;
                }
                else
                    this.product.price = priceObj.price;
            }
        }
    }
};
ProductInfoComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__.ClientServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_6__.OrderServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_5__.HeaderServices }
];
ProductInfoComponent.propDecorators = {
    onProductSelected: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Output }],
    product: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    clearSelectedProduct: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }]
};
ProductInfoComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-product-info',
        template: _product_info_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_product_info_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ProductInfoComponent);



/***/ }),

/***/ 82852:
/*!*******************************************************************!*\
  !*** ./src/app/components/progress-kpi/progress-kpi.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProgressKpiComponent": () => (/* binding */ ProgressKpiComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _progress_kpi_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./progress-kpi.component.html?ngResource */ 59125);
/* harmony import */ var _progress_kpi_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./progress-kpi.component.scss?ngResource */ 35962);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);




let ProgressKpiComponent = class ProgressKpiComponent {
    constructor() {
    }
    ngOnInit() {
        this.setAvance();
    }
    setAvance() {
        if (this.meta > 0) {
            this.avance = (100 * this.valor) / this.meta;
            if (this.avance > 0)
                this.avanceStr = this.avance.toFixed(2);
            else
                this.avanceStr = "0";
            if (this.valor > 0)
                this.valorStr = Math.round(this.valor).toString();
            else
                this.valorStr = "0";
            console.log(this.avance);
            console.log(this.avanceStr);
            this.setColor();
        }
    }
    setColor() {
        if (this.avance <= 25) {
            this.color = '#7c0303'; //rojo
            this.color2 = '#49363f';
            return;
        }
        if (this.avance <= 40) {
            this.color = '#f99f46'; //tomate
            this.color2 = '#48363f';
            return;
        }
        if (this.avance <= 75) {
            this.color = '#fbce64'; //amarillo
            this.color2 = '#554e48';
            return;
        }
        this.color = '#7ad67d'; //verde
        this.color2 = '#294c4f';
    }
};
ProgressKpiComponent.ctorParameters = () => [];
ProgressKpiComponent.propDecorators = {
    label: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    icon: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    meta: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    valor: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }]
};
ProgressKpiComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
        selector: 'app-progress-kpi',
        template: _progress_kpi_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_progress_kpi_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ProgressKpiComponent);



/***/ }),

/***/ 59096:
/*!***********************************!*\
  !*** ./src/app/msg/carteraMsg.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DocCarteraMsg": () => (/* binding */ DocCarteraMsg)
/* harmony export */ });
class DocCarteraMsg {
    constructor() {
        this.total = 0;
        this.toPay = 0;
        this.IdFactura = 0;
        this.pagado = 0;
        this.retenciones = [];
        this.pagos = {};
        this.pagosBorrador = [];
        this.porcentajeProntoPago = 0;
        this.otroPorcentajeProntoPago = 0;
        this.toPayMasProntoPago = 0;
        this.porcentajePP = 0;
    }
    static getPorcentajePP(me) {
        me.porcentajePP =
            (me.porcentajeProntoPago == -1) ?
                me.otroPorcentajeProntoPago :
                me.porcentajeProntoPago;
        return me.porcentajePP;
    }
    static getToPayMasProntoPago(me) {
        //El pronto pago se aplica al total de la factura
        var descProntoPago = me.total * (DocCarteraMsg.getPorcentajePP(me) / 100);
        me.toPayMasProntoPago = me.toPay - descProntoPago;
        return me.toPayMasProntoPago;
    }
    static getMontoRetenciones(me) {
        let ms = 0;
        if (me.retenciones)
            me.retenciones.forEach(ret => ms += ret.Valor);
        return ms;
    }
}


/***/ }),

/***/ 94552:
/*!***********************************!*\
  !*** ./src/app/pages/basePage.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BasePage": () => (/* binding */ BasePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 34929);

class BasePage {
    constructor(ac) {
        this.ac = ac;
    }
    show(msg, title = 'Mensaje', subtitle = '') {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.ac.create({
                cssClass: 'my-custom-class',
                header: title,
                subHeader: subtitle,
                message: msg,
                buttons: ['OK']
            });
            yield alert.present();
        });
    }
}


/***/ }),

/***/ 97026:
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-doc-origen/escoger-doc-origen.component.ts ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EscogerDocOrigenComponent": () => (/* binding */ EscogerDocOrigenComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _escoger_doc_origen_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./escoger-doc-origen.component.html?ngResource */ 60907);
/* harmony import */ var _escoger_doc_origen_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./escoger-doc-origen.component.scss?ngResource */ 30123);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var src_app_services_socioNegocioServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/socioNegocioServices */ 14374);










let EscogerDocOrigenComponent = class EscogerDocOrigenComponent extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, bodegaService, snService, router, cd) {
        super(ac);
        this.bodegaService = bodegaService;
        this.snService = snService;
        this.router = router;
        this.cd = cd;
        this.proveedores = [];
        this.cargandoProveedores = false;
        this.cargandoDocumentosOrigen = false;
        this.documentosOrigen = [];
    }
    ngOnInit() {
        this.setCatalogos();
        this.bodegaService.onEntradaMercanciaCompraSaved().subscribe(tieneCantidadesPendientes => {
            if (tieneCantidadesPendientes) {
                this.onProveedorSelected(this.currentProveedor); //para que se actualicen las cantidades pendientes
            }
        });
    }
    setCatalogos() {
        this.cargandoProveedores = true;
        this.snService.getProveedoresPorTipo(this.tipo).subscribe(me => {
            console.log(me);
            this.cargandoProveedores = false;
            if (me && me.error)
                this.show(me.Error);
            else {
                if (me && me.data && me.data.length == 0)
                    this.show("No existen proveedores con " + this.tipo + " pendientes de ingreso de mercancía!");
                this.proveedores = me.data;
            }
        }, error => this.showComunicationError(error));
    }
    onProveedorSelected(proveedor) {
        console.log(proveedor);
        if (proveedor && proveedor.codProveedor) {
            this.currentProveedor = proveedor;
            console.log(this.tipo);
            switch (this.tipo) {
                case "Factura de Reserva":
                    this.cargarFacturasPorProveedor(proveedor);
                    break;
                case "Pedido de Compra":
                    this.setPedidos(proveedor);
                    break;
            }
        }
    }
    cargarFacturasPorProveedor(proveedor) {
        if (!proveedor || !proveedor.codProveedor)
            return;
        this.cargandoDocumentosOrigen = true;
        this.bodegaService.getFacturasReservaPorProveedor(proveedor.codProveedor).subscribe(me => {
            this.cargandoDocumentosOrigen = false;
            this.documentosOrigen = me;
            this.documentosOrigen.forEach(f => f.proveedor = proveedor.name);
        }, error => this.showComunicationError(error));
    }
    setPedidos(proveedor) {
        this.cargandoDocumentosOrigen = true;
        this.bodegaService.getPedidosByProveedor(proveedor.codProveedor).subscribe(me => {
            console.log(me);
            this.cargandoDocumentosOrigen = false;
            if (me.Error) {
                this.show(me.Error);
                return;
            }
            //this.documentosOrigen=me.Pedidos;
            this.documentosOrigen = [...me.Pedidos]; // importante clonar
            console.log(this.documentosOrigen);
            console.log(this.documentosOrigen.length);
            this.documentosOrigen.forEach(f => f.proveedor = proveedor.name);
            this.cd.detectChanges(); // fuerza refresco
        }, error => this.showComunicationError(error));
    }
    showComunicationError(error) {
        this.cargandoProveedores = false;
        this.cargandoDocumentosOrigen = false;
        if (error && error.message)
            this.show(error.message);
        else
            this.show("Error de comunicación!!");
    }
    ingresarMercancia(documento) {
        src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__.BodegaServices.currentSolicitudEM = documento;
        src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__.BodegaServices.currentSolicitudEM.tipo = this.tipo;
        this.router.navigateByUrl('tabs/registroEm');
    }
};
EscogerDocOrigenComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.AlertController },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__.BodegaServices },
    { type: src_app_services_socioNegocioServices__WEBPACK_IMPORTED_MODULE_4__.SocioNegocioServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ChangeDetectorRef }
];
EscogerDocOrigenComponent.propDecorators = {
    tipo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }]
};
EscogerDocOrigenComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-escoger-doc-origen',
        template: _escoger_doc_origen_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_escoger_doc_origen_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], EscogerDocOrigenComponent);



/***/ }),

/***/ 93266:
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/campania-ofs-modal/campania-ofs-modal.component.ts ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CampaniaOfsModalComponent": () => (/* binding */ CampaniaOfsModalComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _campania_ofs_modal_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./campania-ofs-modal.component.html?ngResource */ 78670);
/* harmony import */ var _campania_ofs_modal_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./campania-ofs-modal.component.scss?ngResource */ 69897);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_pickingServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/pickingServices */ 21316);







let CampaniaOfsModalComponent = class CampaniaOfsModalComponent extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, modalCtrl, pickingService) {
        super(ac);
        this.modalCtrl = modalCtrl;
        this.pickingService = pickingService;
        this.ofs = [];
        this.cargando = false;
    }
    ngOnInit() {
        this.cargarOfs();
    }
    /**
     * Consulta las órdenes de fabricación vinculadas a la campaña seleccionada.
     */
    cargarOfs() {
        if (!this.campania || !this.campania.ID) {
            return;
        }
        this.cargando = true;
        this.pickingService.getOfsByCampania(this.campania.ID).subscribe(resp => {
            this.cargando = false;
            if (resp && resp.error) {
                this.show(resp.error);
                return;
            }
            this.ofs = Array.isArray(resp) ? resp : [];
        }, error => {
            this.cargando = false;
            console.log(error);
            this.show((error && error.message) ? error.message : 'Error al cargar las OFs de la campaña');
        });
    }
    cerrar() {
        this.modalCtrl.dismiss(null, 'cancel');
    }
    procesarPicking() {
        this.modalCtrl.dismiss({ campania: this.campania, ofs: this.ofs }, 'procesar');
    }
};
CampaniaOfsModalComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ModalController },
    { type: src_app_services_pickingServices__WEBPACK_IMPORTED_MODULE_3__.PickingServices }
];
CampaniaOfsModalComponent.propDecorators = {
    campania: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.Input }]
};
CampaniaOfsModalComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-campania-ofs-modal',
        template: _campania_ofs_modal_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_campania_ofs_modal_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], CampaniaOfsModalComponent);



/***/ }),

/***/ 73845:
/*!********************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/procesar-picking-produccion/picking-lote/picking-lote.component.ts ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PickingLoteComponent": () => (/* binding */ PickingLoteComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _picking_lote_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./picking-lote.component.html?ngResource */ 38930);
/* harmony import */ var _picking_lote_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./picking-lote.component.scss?ngResource */ 41436);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var src_app_services_pickingServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/pickingServices */ 21316);








let PickingLoteComponent = class PickingLoteComponent extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, modalCtrl, bodegaService, actionSheetController) {
        super(ac);
        this.modalCtrl = modalCtrl;
        this.bodegaService = bodegaService;
        this.actionSheetController = actionSheetController;
        this.seleccionandoBulto = false;
        this.bodegas = [];
        //bodegaDestino:any={name:'PROD2'}
        this.bodegaDestino = {};
        this.current = src_app_services_pickingServices__WEBPACK_IMPORTED_MODULE_4__.PickingServices.currentComponent;
        this.current.cantidadEnviada = 0.0;
        if (this.current) {
            if (this.current.BodegaOrigen == 'MAT1' && this.esFranccionable())
                this.bodegaDestino = { name: 'PSJ1' };
            else {
                if (this.current.BodegaDestino)
                    this.bodegaDestino = { name: this.current.BodegaDestino };
            }
            this.inicializarCantidadEnviada();
        }
        this.bodegas = bodegaService.getListadoBodegas();
    }
    inicializarCantidadEnviada() {
        if (this.current.ubicacionesSeleccionadas) {
            this.current.ubicacionesSeleccionadas.forEach(u => {
                this.current.cantidadEnviada += u.cantidad;
            });
        }
    }
    seleccionarBulto() {
        this.seleccionandoBulto = true;
    }
    cantEnUbicacionCorrecta(ubicacion) {
        for (let u of this.current.Ubicaciones) {
            if (u.Ubicacion == ubicacion) {
                if (this.current.cantidadUbicacion > u.Cantidad) {
                    this.show('La cantidad registrada en el ubicacición (' + u.Ubicacion + ') es superior a la existente (' + u.Cantidad + ')!!');
                    return false;
                }
            }
        }
        return true;
    }
    deseaBorrar(u) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            if (!u)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            const index = this.current.ubicacionesSeleccionadas.findIndex(us => us.ubicacion == u.ubicacion);
                            this.current.ubicacionesSeleccionadas.splice(index, 1);
                            this.current.cantidadEnviada -= u.cantidad;
                        }
                    }, {
                        text: 'Cancel',
                        icon: 'close',
                        role: 'cancel',
                        handler: () => { }
                    }]
            });
            yield actionSheet.present();
        });
    }
    agregarBulto() {
        console.log(this.current.Lote);
        console.log(this.current.loteSeleccionado);
        this.current.loteSeleccionado = src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__.BodegaServices.quitarCodArticuloDeLote(this.current.loteSeleccionado);
        console.log(this.current.loteSeleccionado);
        if (this.current.Lote !== this.current.loteSeleccionado) {
            this.show("El lote seleccionado no corresponde con el solicitado");
            return;
        }
        if (!this.ubicacionCorrecta(this.current.ubicacionSeleccionada)) {
            this.show("Debe pistolear la ubicación de origen ó el producto no se encuentra en la ubicación seleccionada!!");
            return false;
        }
        if (!this.current.cantidadUbicacion) {
            this.show("Debe registrar la Cantidad de la ubicación seleccionada!!");
            return false;
        }
        if (!this.cantEnUbicacionCorrecta(this.current.ubicacionSeleccionada)) {
            return false;
        }
        if (!this.current.ubicacionesSeleccionadas)
            this.current.ubicacionesSeleccionadas = [];
        let ubicacionYaRegistrada = false;
        this.current.ubicacionesSeleccionadas.forEach(u => {
            if (u.ubicacion == this.current.ubicacionSeleccionada)
                ubicacionYaRegistrada = true;
        });
        if (ubicacionYaRegistrada) {
            this.show("El bulto de la ubicación " + this.current.ubicacionSeleccionada + " ya ha sido registrado");
            return;
        }
        if (this.current.cantidadEnviada >= this.current.Cantidad) {
            this.show("No hace falta seleccionar mas bultos, actualmente ya tiene: " + this.current.cantidadEnviada);
            return;
        }
        this.current.ubicacionesSeleccionadas.push({
            lote: this.current.loteSeleccionado,
            ubicacion: this.current.ubicacionSeleccionada,
            cantidad: this.current.cantidadUbicacion
        });
        if (!this.current.cantidadEnviada)
            this.current.cantidadEnviada = 0.0;
        this.current.cantidadEnviada += this.current.cantidadUbicacion;
        this.encerarSeleccionBulto();
        console.log(this.current);
    }
    encerarSeleccionBulto() {
        this.seleccionandoBulto = false;
        this.current.ubicacionSeleccionada = null;
        this.current.loteSeleccionado = null;
        this.current.cantidadUbicacion = 0;
    }
    cancelarSeleccionBulto() {
        this.encerarSeleccionBulto();
    }
    esFranccionable() {
        return (this.current.UnidadMedida && this.current.UnidadMedida.toLowerCase().includes('kg'));
    }
    onBodegaSelected(me) {
        if (me && me.name)
            this.current.BodegaDestino = me.name;
    }
    onUbicacionSeleccionadaChange(e) {
        console.log(e);
        console.log(this.current);
        this.setCantidadUbicacion();
    }
    setCantidadUbicacion() {
        if (this.current.Ubicaciones) {
            for (let ubicacion of this.current.Ubicaciones) {
                if (this.current.ubicacionSeleccionada == ubicacion.Ubicacion)
                    this.current.cantidadUbicacion = ubicacion.Cantidad;
            }
            ;
        }
    }
    cancel() {
        console.log('cancel');
        console.log(this.current);
        this.encerar();
        return this.modalCtrl.dismiss(null, 'cancel');
    }
    encerar() {
        this.bodegaDestino = null;
        this.current = {};
    }
    confirm() {
        console.log(this.current);
        if (this.valid())
            return this.modalCtrl.dismiss(this.current, 'confirm');
    }
    valid() {
        if (!this.current.BodegaDestino) {
            this.show("Debe indicar la bodega destino!!");
            return false;
        }
        if (this.current.cantidadEnviada < this.current.CantidadReservada) {
            this.show("La suma de las cantidades de los bultos (" + this.current.cantidadEnviada + ") es menor a la requerida para este lote (" + this.current.CantidadReservada + ")");
            return false;
        }
        return true;
    }
    ubicacionCorrecta(ubicacion) {
        for (let u of this.current.Ubicaciones) {
            if (u.Ubicacion == ubicacion)
                return true;
        }
        return false;
    }
};
PickingLoteComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_3__.BodegaServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ActionSheetController }
];
PickingLoteComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-picking-lote',
        template: _picking_lote_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_picking_lote_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PickingLoteComponent);



/***/ }),

/***/ 87442:
/*!******************************************************!*\
  !*** ./src/app/pages/bodega/read-qr/read-qr.page.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReadQrPage": () => (/* binding */ ReadQrPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _read_qr_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./read-qr.page.html?ngResource */ 81463);
/* harmony import */ var _read_qr_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./read-qr.page.scss?ngResource */ 79017);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/utils/configUtils */ 52196);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);









let ReadQrPage = class ReadQrPage {
    constructor(catalogService, bodegaService) {
        this.catalogService = catalogService;
        this.bodegaService = bodegaService;
        this.bodegas = [];
        this.ocultarUbicacion = false;
        this.valorChange = new _angular_core__WEBPACK_IMPORTED_MODULE_7__.EventEmitter();
        this.valorClear = new _angular_core__WEBPACK_IMPORTED_MODULE_7__.EventEmitter();
        this.onError = new _angular_core__WEBPACK_IMPORTED_MODULE_7__.EventEmitter();
        this.codBodegaSeleccionadaChange = new _angular_core__WEBPACK_IMPORTED_MODULE_7__.EventEmitter();
        this.catalogUbicaciones = [];
        this.errorUbicacion = null;
        this.mostrarQr = true;
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'ubicaciones') {
                this.setCatalogoUbicaciones();
            }
        });
    }
    get codBodegaSeleccionada() {
        return this._codBodegaSeleccionada;
    }
    set codBodegaSeleccionada(value) {
        this._codBodegaSeleccionada = value;
        if (value && (!this.bodegaSeleccionada || this.bodegaSeleccionada.name !== value)) {
            this.bodegaSeleccionada = { name: value };
        }
    }
    ngOnInit() {
        if (this.tipo == 'ubicacion') {
            this.setCatalogoUbicaciones();
            if (this.requiereCambioBodega)
                this.setCatalogoBodega();
        }
        if (src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto && this.requiereCambioBodega)
            this.bodegaSeleccionada = { name: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto };
    }
    onBodegaChange(bodegaItem) {
        //console.log(bodegaItem);
        if (bodegaItem && bodegaItem.name) {
            const codBodega = bodegaItem.name;
            //console.log(codBodega);
            this.ocultarUbicacion = !this.bodegaTieneUbicaciones(codBodega);
            //console.log(this.ocultarUbicacion);
            this._codBodegaSeleccionada = codBodega;
            this.codBodegaSeleccionadaChange.emit(codBodega);
        }
    }
    onBodegaBorrada() {
        this._codBodegaSeleccionada = null;
        this.codBodegaSeleccionadaChange.emit(null);
        this.clearQr();
    }
    setCatalogoBodega() {
        this.bodegas = this.bodegaService.getListadoBodegas();
    }
    setCatalogoUbicaciones() {
        this.catalogUbicaciones = [];
        let me = this.catalogService.getCatalogByName('ubicaciones');
        if (me && me.Error) {
            console.log('Error: catalogo bodegas ' + me.Error);
        }
        else {
            this.catalogUbicaciones = me.Ubicaciones;
        }
    }
    validarUbicacion() {
        const ubicacionHasta = this.valor;
        this.errorUbicacion = null;
        if (!this.existeUbicacion(ubicacionHasta)) {
            this.errorUbicacion = "La ubicación selecccionada no esta registrada en SAP";
            return false;
        }
        return true;
    }
    bodegaTieneUbicaciones(codBodega) {
        if (!this.catalogUbicaciones || this.catalogUbicaciones.length == 0)
            this.setCatalogoUbicaciones();
        if (this.catalogUbicaciones) {
            let ubicaciones = this.catalogUbicaciones.find(u => u.includes(codBodega));
            if (ubicaciones)
                return true;
        }
        return false;
    }
    existeUbicacion(ubicacion) {
        for (let item of this.catalogUbicaciones) {
            if (item == ubicacion)
                return true;
        }
        return false;
    }
    qrValChange(e) {
        if (e && e.detail) {
            let me = e.detail.value;
            //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
            let tokenBusqueda = null;
            switch (this.tipo) {
                case 'lote':
                    console.log(me);
                    tokenBusqueda = src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_5__.ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo');
                    /*if(me && me.includes('&')){
                      //se paso el artículo en el QR
                      //Ej: http://app.jbp.com.ec/consultaLote?lote=JB-250520122914&codArticulo=11000092
                      var matrix=me.split('&')
                      if(matrix.length>0)
                        me=matrix[0]
                    }*/
                    break;
                case 'ubicacion':
                    tokenBusqueda = src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_5__.ConfigUtils.getUrlFromEndPointName('urlConsultaUbicacion');
                    break;
            }
            console.log(me);
            if (tokenBusqueda && src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__.StringUtils.contains(me, tokenBusqueda)) {
                this.valor = me.replace(tokenBusqueda, '');
                if (this.tipo == 'ubicacion') {
                    var codBodega = null;
                    if (this.bodegaSeleccionada)
                        codBodega = this.bodegaSeleccionada.name;
                    else
                        codBodega = src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto;
                    if (codBodega) {
                        if (this._codBodegaSeleccionada !== codBodega) {
                            this._codBodegaSeleccionada = codBodega;
                            this.codBodegaSeleccionadaChange.emit(codBodega);
                        }
                        this.valor = codBodega + '-' + this.valor;
                        this.validarUbicacion();
                    }
                    else {
                        this.onError.emit('No se ha definido la planta de producción al que pertence el usuario de bodega. Diríjase al final del apartado de configuración y de click en "Cambiar Usuario"!!');
                        return;
                    }
                }
                this.valorChange.emit(this.valor);
            }
        }
    }
    clearQr() {
        this.valor = null;
        this.valorClear.emit();
    }
};
ReadQrPage.ctorParameters = () => [
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices }
];
ReadQrPage.propDecorators = {
    valor: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    label: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    requiereCambioBodega: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    placeholder: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    tipo: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    codBodegaSeleccionada: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    valorChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Output }],
    valorClear: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Output }],
    onError: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Output }],
    codBodegaSeleccionadaChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Output }]
};
ReadQrPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-read-qr',
        template: _read_qr_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_read_qr_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ReadQrPage);



/***/ }),

/***/ 27698:
/*!*************************************************************************!*\
  !*** ./src/app/pages/configPages/config-vendor/config-vendor.module.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigVendorPageModule": () => (/* binding */ ConfigVendorPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _config_vendor_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config-vendor.page */ 92185);






let ConfigVendorPageModule = class ConfigVendorPageModule {
};
ConfigVendorPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        declarations: [_config_vendor_page__WEBPACK_IMPORTED_MODULE_0__.ConfigVendorPage],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonicModule,
        ],
        exports: [_config_vendor_page__WEBPACK_IMPORTED_MODULE_0__.ConfigVendorPage]
    })
], ConfigVendorPageModule);



/***/ }),

/***/ 92185:
/*!***********************************************************************!*\
  !*** ./src/app/pages/configPages/config-vendor/config-vendor.page.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigVendorPage": () => (/* binding */ ConfigVendorPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _config_vendor_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config-vendor.page.html?ngResource */ 27099);
/* harmony import */ var _config_vendor_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./config-vendor.page.scss?ngResource */ 7825);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 93819);










let ConfigVendorPage = class ConfigVendorPage {
    //@Input()
    //mostrar: boolean=false; //por alguna extraña razón en el menu del cliente siempre se muestra este componente al dar click en cualquier opocion
    constructor(route, catalogService, storageService, userServices, alertController, clientService) {
        this.route = route;
        this.catalogService = catalogService;
        this.storageService = storageService;
        this.userServices = userServices;
        this.alertController = alertController;
        this.clientService = clientService;
        this.catalogsDeleting = false;
    }
    ngOnInit() {
    }
    confirmarCambioUsuario() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Está seguro que desea cambiar de usuario? Si hace esto se borrará toda la información sin sincronizar',
                buttons: [
                    {
                        text: 'No',
                        handler: () => { },
                    },
                    {
                        text: 'Si',
                        handler: () => {
                            this.changeUser();
                        },
                    },
                ],
            });
            yield alert.present();
        });
    }
    changeUser() {
        this.userServices.pin = null;
        this.userServices.currentUser = null;
        this.clientService.selectedClient = null;
        this.catalogsDeleting = true;
        let call = this.storageService.onObjRemoved().subscribe(() => {
            call.unsubscribe();
            console.log('pin removed');
            let call2 = this.storageService.onObjRemoved().subscribe(() => {
                call2.unsubscribe();
                console.log('user removed');
                let call3 = this.catalogService.onCatalogsRemoved().subscribe(() => {
                    call3.unsubscribe();
                    this.catalogsDeleting = false;
                    this.route.navigateByUrl('first-login');
                });
                this.catalogService.clearCacheCatalogs();
            });
            this.storageService.removeObject('user');
        });
        this.storageService.removeObject('pin');
    }
};
ConfigVendorPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_3__.StorageServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_5__.ClientServices }
];
ConfigVendorPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-config-vendor',
        template: _config_vendor_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_config_vendor_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ConfigVendorPage);



/***/ }),

/***/ 1825:
/*!*************************************************************************!*\
  !*** ./src/app/pages/configPages/sync-catalogs/sync-catalogs.module.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SyncCatalogsPageModule": () => (/* binding */ SyncCatalogsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _sync_catalogs_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sync-catalogs.page */ 9195);






let SyncCatalogsPageModule = class SyncCatalogsPageModule {
};
SyncCatalogsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        declarations: [_sync_catalogs_page__WEBPACK_IMPORTED_MODULE_0__.SyncCatalogsPage],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonicModule,
        ],
        exports: [_sync_catalogs_page__WEBPACK_IMPORTED_MODULE_0__.SyncCatalogsPage]
    })
], SyncCatalogsPageModule);



/***/ }),

/***/ 9195:
/*!***********************************************************************!*\
  !*** ./src/app/pages/configPages/sync-catalogs/sync-catalogs.page.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SyncCatalogsPage": () => (/* binding */ SyncCatalogsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _sync_catalogs_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sync-catalogs.page.html?ngResource */ 41264);
/* harmony import */ var _sync_catalogs_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sync-catalogs.page.scss?ngResource */ 41478);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);







let SyncCatalogsPage = class SyncCatalogsPage extends _basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, catalogService) {
        super(ac);
        this.catalogService = catalogService;
        this.syncMsg = 'Sincronizar';
    }
    ngOnInit() {
    }
    syncCatalog(catalogName) {
        /**
         * Se requiere desuscribir cada observable porque este control es
         * instanceado varias veces en la pagina conf.
         */
        let call1 = this.catalogService.onErrorToSyncCatalog().subscribe(msg => {
            call1.unsubscribe();
            this.sincronizando = false;
            this.syncMsg = 'Sincronizar';
            console.log(msg);
            this.show(msg);
        });
        let call2 = this.catalogService.onSincronizandoCatalogos().subscribe(() => {
            call2.unsubscribe();
            this.sincronizando = true;
        });
        let call3 = this.catalogService.onSyncMessage().subscribe(msg => {
            call3.unsubscribe();
            this.syncMsg = msg;
        });
        let call4 = this.catalogService.onCatalogSyncronized().subscribe(() => {
            call4.unsubscribe();
            this.sincronizando = false;
            this.syncMsg = 'Sincronizar';
        });
        this.catalogService.syncCatalog(catalogName, [catalogName]);
    }
};
SyncCatalogsPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices }
];
SyncCatalogsPage.propDecorators = {
    catalog: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__.Input }]
};
SyncCatalogsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-sync-catalogs',
        template: _sync_catalogs_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_sync_catalogs_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], SyncCatalogsPage);



/***/ }),

/***/ 57214:
/*!********************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/fichero/fichero.component.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FicheroComponent": () => (/* binding */ FicheroComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _fichero_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./fichero.component.html?ngResource */ 50899);
/* harmony import */ var _fichero_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./fichero.component.scss?ngResource */ 20845);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);




let FicheroComponent = class FicheroComponent {
    constructor() {
        this.detalleUnidad = {};
    }
    ngOnInit() { }
};
FicheroComponent.ctorParameters = () => [];
FicheroComponent.propDecorators = {
    detalleUnidad: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    tipoUnidad: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }]
};
FicheroComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
        selector: 'app-fichero',
        template: _fichero_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_fichero_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], FicheroComponent);



/***/ }),

/***/ 25974:
/*!***********************************!*\
  !*** ./src/app/pipes/safePipe.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SafePipe": () => (/* binding */ SafePipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ 50318);



let SafePipe = class SafePipe {
    constructor(sanitizer) {
        this.sanitizer = sanitizer;
    }
    transform(html) {
        return this.sanitizer.bypassSecurityTrustHtml(html);
    }
};
SafePipe.ctorParameters = () => [
    { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__.DomSanitizer }
];
SafePipe = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Pipe)({ name: 'safe' })
], SafePipe);



/***/ }),

/***/ 39369:
/*!********************************************!*\
  !*** ./src/app/services/bodegaServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BodegaServices": () => (/* binding */ BodegaServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _userServices__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./userServices */ 48048);
/* harmony import */ var _catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./catalogServices */ 32881);







let BodegaServices = class BodegaServices {
    constructor(http, userService, catalogService) {
        this.http = http;
        this.userService = userService;
        this.catalogService = catalogService;
        this.entradaMercanciaCompraSave = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    }
    static quitarCodArticuloDeLote(me) {
        if (me && me.includes('&')) {
            let matrix = me.split('&');
            return matrix[0];
        }
        return me;
    }
    getListadoBodegas() {
        let ms = [];
        let me = this.catalogService.getCatalogByName('bodegasConUbicaciones');
        if (me && me.Error) {
            console.log('Error: catalogo bodegas ' + me.Error);
        }
        else {
            me.Bodegas.forEach(bodega => {
                ms.push({
                    "name": bodega
                });
            });
        }
        return ms;
    }
    onEntradaMercanciaCompraSaved() {
        return this.entradaMercanciaCompraSave.asObservable();
    }
    getContenidoUbicacion(ubicacion) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/consultaubicacion/' + ubicacion;
        return this.http.get(url).toPromise();
    }
    getPedidosByProveedor(codProveedor) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getPedidosPorProveedor/' + codProveedor;
        return this.http.get(url);
    }
    getFacturasReservaPorProveedor(codProveedor) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getFacturasReservaPorProveedor/' + codProveedor;
        return this.http.get(url);
    }
    getPedidosByFacturaReserva(docNum) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getPedidosPorFacturaReserva/' + docNum;
        return this.http.get(url);
    }
    getEMByProveedor(codProveedor) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getEMPorProveedor/' + codProveedor;
        return this.http.get(url);
    }
    getArticulosConStock() {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getArticulosConStock';
        return this.http.get(url);
    }
    getLotesConStockByCodArticulo(codArticulo) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getLotesConStockByCodArticulo/' + codArticulo + '/impreso'; //para idicar que cod poe es para una etiqueta impresa
        console.log(url);
        return this.http.get(url);
    }
    getDetalleLotePesaje(param) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getDetalleLoteEnPesaje';
        console.log(url);
        console.log(param);
        return this.http.post(url, param);
    }
    guardarEntradaMercanciaPorCompra(documento) {
        if (this.userService.currentUser && this.userService.currentUser.UserName)
            documento.responsable = this.userService.currentUser.UserName;
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('entradaMercanciaCompra');
        return this.http.post(url, documento);
    }
    getUbicacionesYDetArticuloPorLote(loteYcodArticulo) {
        //V2403330&codArticulo=80000343
        console.log(loteYcodArticulo);
        var lote = loteYcodArticulo;
        var codArticulo = null;
        var matrix = loteYcodArticulo.split('&');
        console.log(matrix);
        console.log(matrix.length);
        if (matrix && matrix.length == 2) { // adicional al lote se pasa como parámetro el código del artículo
            lote = matrix[0];
            console.log(lote);
            codArticulo = matrix[1];
            codArticulo = codArticulo.replace('codArticulo=', '');
            console.log(codArticulo);
        }
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('bodega');
        url += '/getUbicacionesYDetArticuloPorLote/' + lote;
        if (codArticulo)
            url += '/' + codArticulo;
        console.log(url);
        return this.http.get(url);
    }
    transferirEntreUbicaciones(me) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('transferenciaStock');
        console.log(url);
        console.log(me);
        return this.http.post(url, me);
    }
    transferirFromST(me) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('tsFromST');
        return this.http.post(url, me);
    }
    transferFromPesajeToMat(me) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('tsFromPesajeToMat');
        return this.http.post(url, me);
    }
};
BodegaServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient },
    { type: _userServices__WEBPACK_IMPORTED_MODULE_1__.UserServices },
    { type: _catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices }
];
BodegaServices = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Injectable)()
], BodegaServices);



/***/ }),

/***/ 3857:
/*!*********************************************!*\
  !*** ./src/app/services/carteraServices.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraServices": () => (/* binding */ CarteraServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _msg_carteraMsg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../msg/carteraMsg */ 59096);
/* harmony import */ var _notificationServices__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notificationServices */ 58600);
/* harmony import */ var _catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./catalogServices */ 32881);
/* harmony import */ var _utils_numberUtils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/numberUtils */ 35508);







var eDocType;
(function (eDocType) {
    eDocType["factura"] = "Factura";
    eDocType["notaCredito"] = "Nota Credito";
})(eDocType || (eDocType = {}));
let CarteraServices = class CarteraServices {
    constructor(notificationService, catalogService) {
        this.notificationService = notificationService;
        this.catalogService = catalogService;
        this.carteraClicked = new rxjs__WEBPACK_IMPORTED_MODULE_4__.Subject();
    }
    onCarteraClicked() {
        return this.carteraClicked.asObservable();
    }
    clickCartera() {
        this.carteraClicked.next();
    }
    getTotalSaldoVencido(cartera) {
        let totalSaldoVencido = 0;
        if (cartera) {
            cartera.forEach(tipoDocumento => {
                if (tipoDocumento.docType == 'Factura' || tipoDocumento.docType == 'Cheque Protestado' || tipoDocumento.docType == 'Saldo a Favor')
                    if (tipoDocumento.ranges) {
                        tipoDocumento.ranges.forEach(r => {
                            if (r.docs) {
                                r.docs.forEach(doc => totalSaldoVencido += doc.toPay);
                            }
                        });
                    }
            });
        }
        return totalSaldoVencido;
    }
    mapCartera(cartera) {
        let ms = [];
        cartera.forEach(c => {
            // se carga el tipo documento por cada item de cartera
            // si no ha sido cargado previamente
            if (!this.existDocType(c.TipoDocumento, ms)) {
                let item = {};
                item.docType = c.TipoDocumento;
                item.ranges = [];
                ms.push(item);
            }
            ms.forEach(item => {
                if (item.docType == 'Nota Credito') {
                    item.notasCredito = cartera.filter(c => c.TipoDocumento == 'Nota Credito');
                }
            });
            //documentos por tipo documento
            ms.forEach(item => {
                if (item.docType == c.TipoDocumento) {
                    if (!this.existRange(c.RangoDiasVencido, item.ranges) && c.TipoDocumento != 'Nota Credito') { //las notas de credito tienen un tratamiento diferente
                        let r = {};
                        r.range = c.RangoDiasVencido;
                        r.totalRange = 0;
                        r.docs = [];
                        // se requiere visualizar los cheques protestados 
                        // para que los vendedores muestren esta información al cliente.
                        r.showDocs = (c.TipoDocumento == 'Factura' || c.TipoDocumento == 'Cheque Protestado' || c.TipoDocumento == 'Saldo a Favor');
                        item.ranges.push(r);
                    }
                    item.ranges.forEach(obj => {
                        if (obj.range == c.RangoDiasVencido) {
                            let doc = new _msg_carteraMsg__WEBPACK_IMPORTED_MODULE_0__.DocCarteraMsg();
                            obj.totalRange += c.SaldoVencido;
                            /*if(c.TipoDocumento==eDocType.factura){
                              obj.totalRange+=c.SaldoVencido
                            }
                            if(c.TipoDocumento==eDocType.notaCredito){
                              obj.totalRange+=c.TotalDocumento
                            }*/
                            doc.total = c.TotalDocumento;
                            doc.toPay = c.SaldoVencido;
                            doc.numDoc = c.NumFolio;
                            doc.IdFactura = c.IdFactura;
                            doc.date = c.FechaDocumento;
                            doc.dueDate = c.FechaVencimiento;
                            doc.comentarios = c.Comentarios;
                            ;
                            doc.tipoDocumento = c.TipoDocumento;
                            doc = this.getCacheDocState(doc); //para habilitar el siguiente documento para edición
                            doc.retenciones = c.Retenciones;
                            doc.pagos = c.Pagos;
                            doc.pagosBorrador = c.PagosBorrador;
                            doc.toPayMasProntoPago = _msg_carteraMsg__WEBPACK_IMPORTED_MODULE_0__.DocCarteraMsg.getToPayMasProntoPago(doc);
                            const sumRetenciones = _msg_carteraMsg__WEBPACK_IMPORTED_MODULE_0__.DocCarteraMsg.getMontoRetenciones(doc);
                            if (doc.tipoDocumento == 'Saldo a Favor' || _utils_numberUtils__WEBPACK_IMPORTED_MODULE_3__.NumberUtils.round(doc.toPayMasProntoPago, 2) >
                                _utils_numberUtils__WEBPACK_IMPORTED_MODULE_3__.NumberUtils.round(sumRetenciones, 2)) //si el saldo no es la retención
                                obj.docs.push(doc);
                            obj.docs = obj.docs.sort((a, b) => {
                                if (a.numDoc > b.numDoc)
                                    return 1;
                                return -1;
                            });
                        }
                    });
                }
            });
        });
        ms.forEach(tipoDoc => {
            //se quitan todos los rangos que no tengan documentos
            tipoDoc.ranges = tipoDoc.ranges.filter(r => r.docs && r.docs.length > 0);
        });
        //se habilita el primer registro de cada tipo documento
        ms.forEach(tipoDocumento => {
            if ((tipoDocumento.docType == 'Factura' || tipoDocumento.docType == 'Cheque Protestado') && tipoDocumento.ranges && tipoDocumento.ranges.length > 0) {
                let firstDoc = tipoDocumento.ranges[0].docs[0];
                if (firstDoc && !firstDoc.isOnCache)
                    firstDoc.habilitado = true;
            }
        });
        return ms;
    }
    getCacheDocState(doc) {
        if (this.notificationService.pagos) {
            for (let pago of this.notificationService.pagos) {
                //enableNexDocument
                if (pago.nextDocNum == doc.numDoc) {
                    doc.habilitado = true;
                }
                for (let cacheDoc of pago.facturasAPagar) {
                    if (doc.numDoc == cacheDoc.numDoc) {
                        cacheDoc.isOnCache = true;
                        return cacheDoc;
                    }
                }
            }
        }
        return doc;
    }
    existDocType(docType, matrix) {
        if (matrix.length == 0)
            return false;
        for (let item of matrix) {
            if (item.docType == docType)
                return true;
        }
        return false;
    }
    existRange(range, matrix) {
        if (matrix.length == 0)
            return false;
        for (let obj of matrix) {
            if (obj.range == range)
                return true;
        }
        return false;
    }
    getCarteraByClient(cartera, idClient) {
        let ms = cartera.filter(c => c.CodSocioNegocio == idClient);
        //se ordena para que las facturas aparezcan primero como tipo de documento
        /*
          Ej. Que en la cartera aparezca primero las facturas,
           luego los cheques protestados
        */
        //OrdenTipoDocumento se setea en la vista de cartera del lado del servidor
        //se ordena por rango
        ms = ms.sort((a, b) => {
            if (a.OrdenRango > b.OrdenRango)
                return -1;
            return 1;
        });
        //se ordena por tipo documento
        ms = ms.sort((a, b) => {
            if (a.OrdenTipoDocumento > b.OrdenTipoDocumento)
                return 1;
            return -1;
        });
        //console.log(ms);
        return ms;
    }
    getCarteraCatalog() {
        let carteraObj = this.catalogService.getCatalogObjByName('cartera');
        return carteraObj;
    }
};
CarteraServices.ctorParameters = () => [
    { type: _notificationServices__WEBPACK_IMPORTED_MODULE_1__.NotificationServices },
    { type: _catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices }
];
CarteraServices = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Injectable)()
], CarteraServices);



/***/ }),

/***/ 32881:
/*!*********************************************!*\
  !*** ./src/app/services/catalogServices.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CatalogServices": () => (/* binding */ CatalogServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _networkServices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./networkServices */ 60404);
/* harmony import */ var _storageService__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./storageService */ 75532);
/* harmony import */ var _utils_stringUtils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/stringUtils */ 93277);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./userServices */ 48048);
/* harmony import */ var _utils_globalUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/globalUtils */ 70022);










let CatalogServices = class CatalogServices {
    constructor(http, networkService, storageService, userService) {
        this.http = http;
        this.storageService = storageService;
        this.userService = userService;
        this.catalogs = [
            { name: "Cartera", catalogName: 'cartera', data: null, date: null, requireVendor: true, ver: false },
            { name: "Clientes", catalogName: 'clients', data: null, date: null, requireVendor: true, ver: false },
            { name: "Productos", catalogName: 'products', data: null, date: null, requireVendor: false, ver: false },
            { name: "Bancos", catalogName: 'banks', data: null, date: null, requireVendor: false, ver: false },
            { name: "Pedidos", catalogName: 'syncOrders', data: null, date: null, requireVendor: true, ver: false },
            { name: "Reacciones", catalogName: 'catalogReacciones', data: null, date: null, requireVendor: false, ver: false },
            { name: "Bodegas con Ubicaciones", catalogName: 'bodegasConUbicaciones', data: null, date: null, requireVendor: false, ver: false },
            { name: "Bodegas", catalogName: 'bodegas', data: null, date: null, requireVendor: false, ver: false },
            { name: "Ubicaciones", catalogName: 'ubicaciones', data: null, date: null, requireVendor: false, ver: false },
            { name: "ProveedoresEM", catalogName: 'catalogProveedoresEM', data: null, date: null, requireVendor: false, ver: false },
            { name: "Información del Visitador", catalogName: 'infoVisitador', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Médicos", catalogName: 'medicos', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Farmacias", catalogName: 'farmacias', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Espacios Contratados", catalogName: 'espaciosContratados', data: null, date: null, requireVendor: false, ver: false },
            { name: "Inventario", catalogName: 'inventario', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Pedidos por Representante", catalogName: 'pedidosPorRepresentante', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Visitas Pendientes", catalogName: 'visitasPendientes', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Distribuidores", catalogName: 'distribuidores', data: null, date: null, requireVendor: false, ver: false },
            { name: "Artículos Venta", catalogName: 'articulosVenta', data: null, date: null, requireVendor: false, ver: false },
            { name: "Artículos Competencia", catalogName: 'articulosCompetencia', data: null, date: null, requireVendor: false, ver: false },
            { name: "Material Promocional", catalogName: 'materialPromocional', data: null, date: null, requireVendor: false, ver: false },
            { name: "Visitas Ciclo Anterior", catalogName: 'visitasCicloAnterior', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: true },
            { name: "Ciclos", catalogName: 'ciclos', data: null, date: null, requireVendor: false, ver: false, requireEmailUser: false },
            { name: "Especialidades", catalogName: 'especialidades', data: null, date: null, requireVendor: false },
        ];
        this.online = false;
        //syncOrders
        this.syncMessage = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.errorToSyncCatalog = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.catalogsRemoved = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.sincronizandoCatalogos = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.cacheCatalogUpdated = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.catalogLoaded = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        //cuando desde el apartado de configuraciones se forza el sincronizado
        //de un catálogo
        this.catalogSyncronized = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        networkService.onNetworkChange().subscribe(online => {
            this.online = online;
        });
    }
    onSincronizandoCatalogos() {
        return this.sincronizandoCatalogos.asObservable();
    }
    onCatalogLoaded() {
        return this.catalogLoaded.asObservable();
    }
    onCatalogSyncronized() {
        return this.catalogSyncronized.asObservable();
    }
    onCacheCatalogUpdated() {
        return this.cacheCatalogUpdated.asObservable();
    }
    onErrorToSyncCatalog() {
        return this.errorToSyncCatalog.asObservable();
    }
    onCatalogsRemoved() {
        return this.catalogsRemoved.asObservable();
    }
    onSyncMessage() {
        return this.syncMessage.asObservable();
    }
    //se cargan todos los catálogos al iniciarse el sistema
    prepareCacheCatalogs(catalogName = null) {
        console.log(catalogName);
        let catalogsToProcess = [];
        /*
            solo carga el catalogo mandado como parámetro
            caso contrario todos
        */
        if (catalogName) {
            //catalogReacciones
            if (this.catalogoHabilitadoParaUsuarioLogeado(catalogName)) {
                console.log('Iniciando proceso: ' + catalogName);
                catalogsToProcess.push(catalogName);
            }
        }
        else {
            this.catalogs.forEach(c => {
                if (!c.data) { //solo se carga los catalogos que no tienen data y que están permitidos por el usuario
                    c.ver = this.catalogoHabilitadoParaUsuarioLogeado(c.catalogName);
                    //console.log(c.name);
                    //console.log(habilitado);
                    if (c.ver)
                        catalogsToProcess.push(c.catalogName);
                }
            });
        }
        /*
         solo se envia el primer catálogo ya que la función
         se llama a si misma para cargar el resto
         si no esta en cache lo trae del servidor
        */
        this.setCacheCatalog(catalogsToProcess[0], catalogsToProcess);
    }
    sincronizarTodos(toProcess = null) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            //this.prepareCacheCatalogs();
            if (!toProcess) { // si no paso nada como parametro manda a sincronizar  todo catálogo con datos
                const catalogosConDatos = this.catalogs.filter(c => c.data);
                toProcess = [];
                catalogosConDatos.forEach(c => { toProcess.push(c.catalogName); });
            }
            //borro todos los catalogos
            for (let catalogName of toProcess) {
                yield this.storageService.removeObject(catalogName);
            }
            this.syncCatalog(toProcess[0], toProcess);
        });
    }
    catalogoHabilitadoParaUsuarioLogeado(catalogName) {
        if (this.userService.esUsuarioPublicoFarmacoVigilancia() && catalogName == 'catalogReacciones')
            return true;
        //console.log(this.userService.currentUser);   
        if (this.userService.currentUser.ModulosAcceso.Ventas) {
            if (catalogName == "cartera" || catalogName == "clients" || catalogName == "products"
                || catalogName == "banks" || catalogName == "syncOrders")
                return true;
        }
        if (this.userService.currentUser.ModulosAcceso.FarmacoVigilancia) {
            if (catalogName == "catalogReacciones")
                return true;
        }
        if (this.userService.currentUser.ModulosAcceso.ControlCalidad) {
            if (catalogName == "bodegasConUbicaciones"
                || catalogName == "bodegas"
                || catalogName == "ubicaciones")
                return true;
        }
        if (this.userService.currentUser.ModulosAcceso.Bodega) {
            if (catalogName == "bodegasConUbicaciones"
                || catalogName == "bodegas"
                || catalogName == "catalogProveedoresEM"
                || catalogName == "ubicaciones"
                || catalogName == "catalogProveedoresConPedidos")
                return true;
        }
        if (this.userService.currentUser.ModulosAcceso.VisitadoresMedicosFarmacias) {
            if (catalogName == "infoVisitador"
                || catalogName == "medicos"
                || catalogName == "farmacias"
                || catalogName == "inventario"
                || catalogName == "pedidosPorRepresentante"
                || catalogName == "distribuidores"
                || catalogName == "articulosVenta"
                || catalogName == "visitasPendientes"
                || catalogName == "materialPromocional"
                || catalogName == "visitasCicloAnterior"
                || catalogName == "ciclos"
                || catalogName == "espaciosContratados"
                || catalogName == "articulosCompetencia"
                || catalogName == "especialidades")
                return true;
        }
        return false;
    }
    /*
    Esta función se llama a si misma para hasta que se procesen todos los catálogos
    de catalogsToProcess
    */
    setCacheCatalog(catalogName, catalogsToProcess) {
        let call = this.storageService.onValueArrived().subscribe(catalog => {
            call.unsubscribe();
            if (catalog) {
                console.log('trae del local');
                //se carga el catalogo
                this.catalogs.forEach(c => {
                    if (c.catalogName == catalogName) {
                        c.date = catalog.date;
                        c.data = catalog.data;
                    }
                });
                this.removeCatalogToProcess(catalogName, catalogsToProcess);
                this.procesarSiguienteCatalogo(catalogsToProcess);
            }
            else { // trae desde el servidor
                console.log('trae del servidor');
                this.syncCatalog(catalogName, catalogsToProcess);
            }
        });
        this.storageService.prepareGetObject(catalogName);
    }
    procesarSiguienteCatalogo(catalogsToProcess) {
        if (catalogsToProcess.length > 0) {
            this.setCacheCatalog(catalogsToProcess[0], catalogsToProcess);
        }
        else
            this.catalogLoaded.next(); // se cargaron todos los catalogos y finaliza el procesamiento    
    }
    getCatalogFromBdd(catalogName, requireVendor, requireEmailUser) {
        console.log(catalogName);
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_3__.ConfigUtils.getUrlFromEndPointName(catalogName);
        if (!url)
            return;
        if (requireVendor)
            url += '/' + this.userService.currentUser.IdVendor;
        if (requireEmailUser)
            url += '/' + this.userService.currentUser.correo;
        console.log(url);
        return this.http.get(url);
    }
    syncOneCatalog(catalogName) {
        this.syncCatalog(catalogName, [catalogName]);
    }
    syncCatalog(catalogName, catalogsToProcess) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            /**
             * Se incorpora esta bandera porque se intenta sincronizar
             * hasta que encuentre conexión a internet o mientras
             * existan catálogos pendientes de procesar en catalogsToProcess
             * invocado desde la función: setCacheCatalog
             */
            console.log('checkPoint');
            console.log(catalogName);
            if (!catalogName)
                return;
            if (this.sincronizandoCatalogo)
                return;
            //espero hasta 1 minuto para ver si tengo conexión
            let numSeg = 0;
            while (!this.online && numSeg <= 60) {
                numSeg++;
                console.log(numSeg);
                yield _utils_globalUtils__WEBPACK_IMPORTED_MODULE_5__.GlobalUtils.sleep(1000);
            }
            if (!this.online) {
                const msg = "Se ha tratado tener conexión con el servidor por 1 min para traer el catálogo: " + catalogName + ".Verifique su conexión a internet y vuelva a intentar";
                console.log(msg);
                this.syncMessage.next(msg);
                return;
            }
            this.sincronizandoCatalogo = true;
            this.sincronizandoCatalogos.next();
            let cacheCatalog = this.catalogs.filter(c => c.catalogName == catalogName).shift();
            this.syncMessage.next('Sincronizando ' + cacheCatalog.name + '...');
            let call = this.getCatalogFromBdd(catalogName, cacheCatalog.requireVendor, cacheCatalog.requireEmailUser).subscribe(catalog => {
                console.log(catalog);
                call.unsubscribe();
                if (catalog && catalog.error) {
                    this.errorToSyncCatalog.next(catalog.error);
                    console.log(catalog.error);
                    return;
                }
                if (!catalog) {
                    const error = 'No se pudo traer el catálogo: ' + catalogName;
                    this.errorToSyncCatalog.next(error);
                    console.log(error);
                    return;
                }
                if (catalog) {
                    this.removeCatalogToProcess(catalogName, catalogsToProcess);
                    if (catalog.length == 1 && catalog[0].error) { //si hay un error interno
                        this.sincronizandoCatalogo = false;
                        this.errorToSyncCatalog.next(catalog[0].error);
                    }
                    else {
                        let call2 = this.storageService.onObjSetted().subscribe(() => {
                            call2.unsubscribe();
                            this.syncMessage.next('');
                            this.catalogSyncronized.next();
                            this.sincronizandoCatalogo = false;
                        });
                        this.setLocalCatalog(catalogName, catalog);
                    }
                    this.procesarSiguienteCatalogo(catalogsToProcess);
                }
            }, error => {
                var msg = null;
                this.sincronizandoCatalogo = false;
                this.removeCatalogToProcess(catalogName, catalogsToProcess); //se quita el catalogo por error de obtención de datos
                if (error && error.message)
                    msg = error.message;
                else
                    msg = 'Error de comunicacion, intente mas tarde!!';
                console.log(msg);
                this.errorToSyncCatalog.next(msg);
            });
        });
    }
    /**
     *
     * Esta función guarda en el caché local del computador
     */
    setLocalCatalog(catalogName, catalog) {
        let cacheItem = {
            data: catalog,
            date: _utils_stringUtils__WEBPACK_IMPORTED_MODULE_2__.StringUtils.getCurrentDate()
        };
        this.updateCacheCatalog(catalogName, cacheItem);
        this.storageService.setObject(catalogName, cacheItem);
    }
    removeCatalogToProcess(catalogName, catalogsToProcess) {
        let index = catalogsToProcess.indexOf(catalogName, 0);
        if (index > -1) {
            catalogsToProcess.splice(index, 1);
        }
    }
    updateCacheCatalog(catalogName, catalog) {
        this.catalogs.forEach(c => {
            if (c.catalogName == catalogName) {
                c.data = catalog.data;
                c.date = catalog.date;
                this.cacheCatalogUpdated.next(catalogName);
            }
        });
    }
    getCatalogByName(catalogName) {
        var catalog = this.catalogs.find(c => c.catalogName == catalogName);
        if (catalog)
            //console.log(catalog);
            return catalog.data;
        return null;
    }
    getCatalogObjByName(catalogName) {
        for (let catalog of this.catalogs) {
            if (catalog.catalogName == catalogName)
                return catalog;
        }
    }
    clearCacheCatalogs() {
        this.catalogs.forEach(c => {
            this.clearCacheCatalog(c.catalogName);
            c.data = null;
            c.date = null;
        });
    }
    clearCacheCatalog(catalogName) {
        let call = this.storageService.onObjRemoved().subscribe(() => {
            call.unsubscribe();
            this.catalogsRemoved.next(catalogName);
        });
        this.storageService.removeObject(catalogName);
    }
};
CatalogServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpClient },
    { type: _networkServices__WEBPACK_IMPORTED_MODULE_0__.NetworkServices },
    { type: _storageService__WEBPACK_IMPORTED_MODULE_1__.StorageServices },
    { type: _userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices }
];
CatalogServices = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Injectable)()
], CatalogServices);



/***/ }),

/***/ 94117:
/*!********************************************!*\
  !*** ./src/app/services/clientServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClientServices": () => (/* binding */ ClientServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _catalogServices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./catalogServices */ 32881);
var ClientServices_1;




let ClientServices = ClientServices_1 = class ClientServices {
    constructor(catalogService) {
        this.catalogService = catalogService;
        this._selectClient = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this._selectMenuItem = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    selectClient(client) {
        this.selectedClient = client;
        this._selectClient.next(client);
    }
    selectClientById(id) {
        if (!ClientServices_1.clients)
            this.setClientsCatalog();
        let client = ClientServices_1.clients.filter(c => c.id == id).shift();
        this.selectClient(client);
    }
    setClientsCatalog() {
        ClientServices_1.clients = this.catalogService.getCatalogObjByName('clients').data;
    }
    selectMenuItem(menuItemTitle) {
        this._selectMenuItem.next(menuItemTitle);
    }
    onSelectMenuItem() {
        return this._selectMenuItem.asObservable();
    }
    onSelectedClient() {
        return this._selectClient.asObservable();
    }
};
ClientServices.ctorParameters = () => [
    { type: _catalogServices__WEBPACK_IMPORTED_MODULE_0__.CatalogServices }
];
ClientServices = ClientServices_1 = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], ClientServices);



/***/ }),

/***/ 78042:
/*!********************************************!*\
  !*** ./src/app/services/configServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigServices": () => (/* binding */ ConfigServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _storageService__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storageService */ 75532);
var ConfigServices_1;




let ConfigServices = ConfigServices_1 = class ConfigServices {
    constructor(storageService) {
        this.storageService = storageService;
        this.setEtiquetaConfig = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    onEtiquetaConfigSetted() {
        return this.setEtiquetaConfig.asObservable();
    }
    setEtiquetaConf(localConfig, ancho, alto, left, top) {
        if (!localConfig)
            localConfig = {};
        localConfig.etiqueta = {};
        localConfig.etiqueta.ancho = ancho;
        localConfig.etiqueta.alto = alto;
        localConfig.etiqueta.left = left;
        localConfig.etiqueta.top = top;
        let call = this.storageService.onObjSetted().subscribe(() => {
            call.unsubscribe();
            this.setEtiquetaConfig.next(localConfig);
            ConfigServices_1.localConfig = localConfig;
        });
        this.storageService.setObject('localConfig', localConfig);
    }
};
ConfigServices.localConfig = {};
ConfigServices.ctorParameters = () => [
    { type: _storageService__WEBPACK_IMPORTED_MODULE_0__.StorageServices }
];
ConfigServices = ConfigServices_1 = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], ConfigServices);



/***/ }),

/***/ 55493:
/*!********************************************!*\
  !*** ./src/app/services/headerServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HeaderServices": () => (/* binding */ HeaderServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _bodegaServices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./bodegaServices */ 39369);




let HeaderServices = class HeaderServices {
    constructor() {
        this.pageChange = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this.viewBackButtonChange = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    getPageTitle(pageUrl) {
        let title = "ReportApp";
        let subTitle = '';
        const tituloFV = 'Farmacovigilancia';
        const subtituloFV = 'FOR-ARH-007 Recepción de eventos adversos y reacciones adversas de medicamentos';
        //console.log(pageUrl);
        switch (pageUrl) {
            case '/tabs':
                title = "Home";
                break;
            case '/tabs/home':
                title = "Home";
                break;
            case '/tabs/cartera':
                title = "Cartera";
                break;
            case '/tabs/pago':
                title = "Registrar Pago";
                break;
            case '/tabs/order':
                title = "Pedido";
                break;
            case '/tabs/order_report':
                title = "Pedidos Sincronizados";
                break;
            case '/tabs/notification':
                title = "Notificaciones";
                break;
            case '/tabs/client':
                title = "Menú Cliente";
                break;
            case '/tabs/config':
                title = "Configuraciones";
                break;
            case '/tabs/reacciones':
                title = tituloFV;
                subTitle = subtituloFV;
                break;
            case '/reacciones':
                title = tituloFV;
                subTitle = subtituloFV;
                break;
            case '/tabs/emCompra':
                title = "Entrada de Mercancía";
                subTitle = "Por Compra";
                break;
            case '/tabs/registroEm':
                title = "Registrar Mercancía";
                if (_bodegaServices__WEBPACK_IMPORTED_MODULE_0__.BodegaServices.currentSolicitudEM && _bodegaServices__WEBPACK_IMPORTED_MODULE_0__.BodegaServices.currentSolicitudEM.tipo)
                    subTitle = "Por " + _bodegaServices__WEBPACK_IMPORTED_MODULE_0__.BodegaServices.currentSolicitudEM.tipo;
                break;
            case '/tabs/emFRCompra':
                title = "Registrar Mercancía";
                subTitle = "Por Factura de reserva de Compra";
                break;
            case '/tabs/tipoEmImp':
                title = "Imprimir QR Entrada de Mercancia";
                break;
            case '/tabs/listadoEmPorProveedor':
                title = "Imprimir Etiqueta";
                subTitle = "Entradas de Mercancía con stock por Proveedor";
                break;
            case '/tabs/listadoEmPorArticulo':
                title = "Imprimir Etiqueta";
                subTitle = "Entradas de Mercancía con stock por Artículo";
                break;
            case '/tabs/moverArticulos':
                title = "Mover Articulos";
                subTitle = "Dentro de la bodega";
                break;
            case '/tabs/tipoPicking':
                title = "Picking Producción";
                subTitle = "Seleccione el tipo de picking";
                break;
            case '/tabs/pickingProduccion':
                title = "Picking Producción";
                subTitle = "Por Orden de Fabricación";
                break;
            case '/tabs/pickingCampania':
                title = "Picking Producción";
                subTitle = "Por Campaña";
                break;
            case '/tabs/sacarDePesaje':
                title = "Sacar MP de Pesaje";
                subTitle = "Materia Prima Fraccionable";
                break;
            case '/tabs/procesarPickingProduccion':
                title = "Procesar Picking";
                subTitle = "Producción";
                break;
            case '/tabs/procesarPickingCampania':
                title = "Procesar Picking";
                subTitle = "Campaña";
                break;
            case '/tabs/registrarVisita':
                title = "Visitas";
                subTitle = "Médicos y Farmacias";
                break;
            case '/tabs/analisisPreVisita':
                title = "Análisis Pre-Visita";
                subTitle = "Médicos y Farmacias";
                break;
            case '/tabs/registrarVisitaDetalle':
                title = "Registro Visita";
                break;
            case '/tabs/pedido':
                title = "Pedido";
                subTitle = "Farmacia";
                break;
            case '/tabs/registroFactura':
                title = "Registro de Facturas";
                subTitle = "en Pedidos";
                break;
            case '/tabs/ficheros':
                title = "Ficheros";
                subTitle = "Médicos y Farmacias";
                break;
            case '/tabs/vmfReportes':
                title = "Reportes";
                subTitle = "Kpis y Consultas";
                break;
            case '/tabs/rptProductos':
                title = "Reporte de Productos";
                break;
            case '/tabs/rptVisitas':
                title = "Reporte de Visitas";
                break;
            case '/tabs/rptPedidos':
                title = "Reporte de Pedidos";
                break;
        }
        this.pageChange.next(pageUrl);
        let ms = { titulo: title, subtitulo: subTitle };
        return ms;
    }
    onPageChanged() {
        return this.pageChange.asObservable();
    }
    onViewBackButtonChange() {
        return this.viewBackButtonChange.asObservable();
    }
    setViewBackButtonChange(ver) {
        console.log(ver);
        this.viewBackButtonChange.next(ver);
    }
};
HeaderServices.ctorParameters = () => [];
HeaderServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], HeaderServices);



/***/ }),

/***/ 91581:
/*!*******************************************!*\
  !*** ./src/app/services/loginServices.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoginServices": () => (/* binding */ LoginServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);




var eDocType;
(function (eDocType) {
    eDocType["factura"] = "Factura";
    eDocType["notaCredito"] = "Nota Credito";
})(eDocType || (eDocType = {}));
let LoginServices = class LoginServices {
    constructor(http) {
        this.http = http;
    }
    login(me) {
        if (me && !me.AppName)
            me.AppName = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.appName;
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('user') + '/login';
        console.log(url);
        return this.http.post(url, me);
    }
};
LoginServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient }
];
LoginServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], LoginServices);



/***/ }),

/***/ 78539:
/*!********************************************!*\
  !*** ./src/app/services/medicoServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MedicoServices": () => (/* binding */ MedicoServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 28784);



let MedicoServices = class MedicoServices {
    constructor(http) {
        this.http = http;
    }
};
MedicoServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient }
];
MedicoServices = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)()
], MedicoServices);



/***/ }),

/***/ 60404:
/*!*********************************************!*\
  !*** ./src/app/services/networkServices.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NetworkServices": () => (/* binding */ NetworkServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ionic-native/network/ngx */ 33532);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);




let NetworkServices = class NetworkServices {
    //navivator is used on browser test
    //network used on device
    constructor(n) {
        this.netWorkConnected = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        n.onConnect().subscribe(() => {
            this.netWorkConnected.next(true);
        });
        n.onDisconnect().subscribe(() => {
            this.netWorkConnected.next(false);
        });
        this.checkNavigatorOnline();
    }
    onNetworkChange() {
        return this.netWorkConnected.asObservable();
    }
    checkNavigatorOnline() {
        var that = this;
        setTimeout(() => {
            that.checkNavigatorOnline();
            this.netWorkConnected.next(navigator.onLine);
        }, 3000);
    }
};
NetworkServices.ctorParameters = () => [
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_0__.Network }
];
NetworkServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], NetworkServices);



/***/ }),

/***/ 58600:
/*!**************************************************!*\
  !*** ./src/app/services/notificationServices.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationServices": () => (/* binding */ NotificationServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _storageService__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storageService */ 75532);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _pagoServices__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pagoServices */ 67225);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _clientServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./clientServices */ 94117);
/* harmony import */ var _networkServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./networkServices */ 60404);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _catalogServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./catalogServices */ 32881);
/* harmony import */ var _reaccionServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./reaccionServices */ 78765);
/* harmony import */ var _userServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./userServices */ 48048);
/* harmony import */ var _visitaServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./visitaServices */ 92444);
/* harmony import */ var _pedidoServices__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./pedidoServices */ 30265);















let NotificationServices = class NotificationServices {
    constructor(storageService, pagoService, userService, reaccionServices, catalogService, route, http, networkService, clientService) {
        this.storageService = storageService;
        this.pagoService = pagoService;
        this.userService = userService;
        this.reaccionServices = reaccionServices;
        this.catalogService = catalogService;
        this.route = route;
        this.http = http;
        this.networkService = networkService;
        this.clientService = clientService;
        //list of items
        this.orders = [];
        this.pagos = [];
        this.reacciones = []; // reacciones adversas a medicamentos notificados por visitadores medicos
        this.visitas = [];
        this.pedidos = [];
        this.changeNumNotification = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.numNotifactions = 0;
        this.itemsSetted = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.itemEdit = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.showMessage = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.showStatusMessage = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.busy = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.itemCacheSaved = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.itemCacheSavedOnBdd = new rxjs__WEBPACK_IMPORTED_MODULE_10__.Subject();
        this.networkService.onNetworkChange().subscribe(online => {
            this.online = online;
        });
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'cartera')
                this.showMessage.next('Se actulaizó la cartera desde la bdd!!');
        });
    }
    onItemEdit() {
        return this.itemEdit.asObservable();
    }
    onItemCacheSaved() {
        return this.itemCacheSaved.asObservable();
    }
    onItemCacheSavedOnBdd() {
        return this.itemCacheSavedOnBdd.asObservable();
    }
    onItemssSetted() {
        return this.itemsSetted.asObservable();
    }
    onBusy() {
        return this.busy.asObservable();
    }
    onShowMessage() {
        return this.showMessage.asObservable();
    }
    onShowStatusMessage() {
        return this.showStatusMessage.asObservable();
    }
    editCacheItem(cacheItemToEdit) {
        console.log(cacheItemToEdit);
        switch (cacheItemToEdit.cacheName) {
            case 'pagos': //tomar este como referencia para nuevos caches
                this.route.navigateByUrl('tabs/pago').then(() => {
                    this.itemEdit.next(cacheItemToEdit);
                });
                break;
            case 'reacciones':
                this.reaccionServices.reaccion = cacheItemToEdit.cacheItem;
                this.route.navigateByUrl('tabs/reacciones');
                this.reaccionServices.editReaccion();
                break;
            case 'visitas':
                this.route.navigateByUrl('tabs/registrarVisitaDetalle');
                this.itemEdit.next(cacheItemToEdit.cacheItem);
                _visitaServices__WEBPACK_IMPORTED_MODULE_8__.VisitaServices.cacheVisita = cacheItemToEdit.cacheItem;
                break;
            case 'pedidos':
                this.route.navigateByUrl('tabs/pedido');
                this.itemEdit.next(cacheItemToEdit.cacheItem);
                _pedidoServices__WEBPACK_IMPORTED_MODULE_9__.PedidoServices.cachePedido = cacheItemToEdit.cacheItem;
                break;
        }
    }
    prepareNotifications() {
        this.prepareNotification('orders');
        this.prepareNotification('pagos');
        this.prepareNotification('reacciones');
        this.prepareNotification('visitas');
        this.prepareNotification('pedidos');
    }
    prepareNotification(cacheName) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            let items = yield this.storageService.prepareGetObject2(cacheName);
            this.showItems(items, cacheName);
        });
    }
    pushNotification(numNotification) {
        this.numNotifactions = numNotification;
        this.changeNumNotification.next(this.numNotifactions);
    }
    onNumNofificationChange() {
        return this.changeNumNotification.asObservable();
    }
    // puede ser pagos, pedidos o cualquier objeto suceptible de estar
    // en el area de notificaciones
    saveItemOnCache(item, cacheName, deleteRequest = false) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            if (!item)
                return;
            let items = yield this.storageService.prepareGetObject2(cacheName);
            console.log(items, 'cache visitas:');
            if (!items)
                items = [];
            if (!this.exiteItem(item, items)) {
                items.push(item); //insert
            }
            else {
                let idItem = items.findIndex(p => p.key == item.key);
                if (idItem >= 0) {
                    if (deleteRequest) { //delete
                        items.splice(idItem, 1);
                    }
                    else //edit
                        items[idItem] = item;
                }
            }
            this.setColsInfo(cacheName, items);
            this.saveItemsOnCache(items, cacheName);
            console.log(items);
        });
    }
    exiteItem(item, items) {
        if (!items)
            return false;
        if (item.length == 0)
            return false;
        for (let obj of items) {
            console.log(obj, 'cache');
            console.log(item, 'obj actualizado');
            if (obj.key == item.key)
                return true;
        }
        return false;
    }
    setColsInfo(cacheName, items) {
        switch (cacheName) {
            case 'pagos':
                items.forEach(item => {
                    item.col1 = 'USD ' + item.totalPagado.toFixed(2);
                    item.col2 = item.tipoPago;
                });
                break;
            case 'reacciones':
                items.forEach(item => {
                    item.col1 = item.nombres + ' ' + item.apellidos;
                    item.col2 = item.fechaRegistro;
                });
                break;
            case 'visitas':
                items.forEach(item => {
                    let tipoUnidad = '';
                    if (item.tipoUnidad == 'medico')
                        tipoUnidad = 'Médico';
                    if (item.tipoUnidad == 'farmacia')
                        tipoUnidad = 'Farmacia';
                    item.col1 = 'Ciclo: ' + item.ciclo + ' dia: ' + item.diaCicloActual;
                    item.col2 = item.unidadVisita + ' (' + tipoUnidad + ')';
                });
                break;
            case 'pedidos':
                items.forEach(item => {
                    item.col1 = 'Distribuidor: ' + item.distribuidor.name;
                    item.col2 = 'Farmacia: ' + item.farmacia.name;
                    item.col3 = 'USD ' + item.total.toFixed(2);
                });
                break;
        }
    }
    saveItemsOnCache(items, cacheName) {
        let call = this.storageService.onObjSetted().subscribe(() => {
            call.unsubscribe();
            this.showItems(items, cacheName);
            this.itemCacheSaved.next(cacheName);
        });
        this.storageService.setObject(cacheName, items);
    }
    showItems(items, cacheName) {
        switch (cacheName) {
            case 'orders':
                this.orders = items;
                break;
            case 'pagos':
                this.pagos = items;
                break;
            case 'reacciones':
                this.reacciones = items;
                break;
            case 'visitas':
                this.visitas = items;
                break;
            case 'pedidos':
                this.pedidos = items;
                break;
        }
        let numOrders = 0;
        let numPagos = 0;
        let numReacciones = 0;
        let numVisitas = 0;
        let numPedidos = 0;
        if (this.orders)
            numOrders = this.orders.length;
        if (this.pagos)
            numPagos = this.pagos.length;
        if (this.reacciones)
            numReacciones = this.reacciones.length;
        if (this.visitas)
            numVisitas = this.visitas.length;
        if (this.pedidos)
            numPedidos = this.pedidos.length;
        let numNotifactions = numOrders + numPagos + numReacciones + numVisitas + numPedidos;
        this.pushNotification(numNotifactions);
    }
    getUrlWs(cacheName) {
        let endPointName;
        switch (cacheName) {
            case 'orders':
                endPointName = 'order';
                break;
            case 'pagos':
                endPointName = 'pago';
                break;
            case 'reacciones':
                endPointName = 'reacciones';
                break;
            case 'visitas':
                endPointName = 'visitas';
                break;
            case 'pedidos':
                endPointName = 'pedidos';
                break;
        }
        if (!endPointName)
            return null;
        return _utils_configUtils__WEBPACK_IMPORTED_MODULE_4__.ConfigUtils.getUrlFromEndPointName(endPointName);
    }
    getTitulo(cacheName) {
        switch (cacheName) {
            case 'orders':
                return 'pedidos';
            case 'pagos':
                return 'pagos';
            case 'reacciones':
                return 'reacciones';
            case 'visitas':
                return 'visitas';
            case 'pedidos':
                return 'pedidos';
        }
        return 'items';
    }
    showMessageFromControl(msg, idControl) {
        let ms = {
            "msg": msg,
            "idControl": idControl
        };
        this.showMessage.next(ms);
    }
    syncItems(items, cacheName, idControl) {
        let titulo = this.getTitulo(cacheName);
        if (!this.online) {
            this.showMessageFromControl('Necesita estar conectado a internet para enviar los ' + titulo + '!!', idControl);
            return;
        }
        let urlWs = this.getUrlWs(cacheName);
        if (!urlWs) {
            this.showMessageFromControl('No se ha configurado la url del servicio web para: ' + cacheName, idControl);
            return;
        }
        this.busy.next(true);
        this.showStatusMessage.next('Sincronizando ' + titulo + '...');
        console.log(urlWs);
        let call = this.http.post(urlWs, items).subscribe(resps => {
            call.unsubscribe();
            console.log(resps);
            this.busy.next(false);
            this.showStatusMessage.next('');
            let i = 0;
            let msgNotSync = '';
            let sincronizadosOk = 0;
            resps.forEach(resp => {
                if (resp == 'ok') {
                    if (resp == 'ok')
                        sincronizadosOk++;
                    items[i].synchronized = true;
                }
                else {
                    items[i].synchronized = false;
                    msgNotSync += items[i].col1 + ': ' + resp;
                }
                i++;
            });
            if (sincronizadosOk > 0 && cacheName == 'pagos') {
                this.actualizarCartera();
            }
            let sycronizedItems = items.filter(o => o.synchronized);
            this.itemCacheSavedOnBdd.next(cacheName);
            console.log('Items sincronizados:', sycronizedItems);
            if (cacheName == 'reacciones') {
                _userServices__WEBPACK_IMPORTED_MODULE_7__.UserServices.logMe.Obs = 'Sincronizada Notificación de Fármaco vigilancia';
                this.userService.log();
            }
            //TO DO: guardar pagos sincronizados en la app
            //this.saveSyncronizedOrdersOnCache(sycronizedOrders)
            this.removeSyncronizedItemFromCache(sycronizedItems, cacheName);
            if (sycronizedItems.length == items.length)
                this.showMessageFromControl('Se han sincronizado los items seleccionados', idControl);
            else {
                this.showMessageFromControl('Al menos un item no se sincronizó reporte lo siguiente al administrador del sistema: ' + msgNotSync, idControl);
            }
        }, error => {
            var _a, _b, _c;
            console.log(error);
            this.busy.next(false);
            let serverMsg = '';
            if (typeof (error === null || error === void 0 ? void 0 : error.error) === 'string') {
                serverMsg = error.error;
            }
            else if (((_a = error === null || error === void 0 ? void 0 : error.error) === null || _a === void 0 ? void 0 : _a.message) || ((_b = error === null || error === void 0 ? void 0 : error.error) === null || _b === void 0 ? void 0 : _b.Message) || ((_c = error === null || error === void 0 ? void 0 : error.error) === null || _c === void 0 ? void 0 : _c.error)) {
                serverMsg = error.error.message || error.error.Message || error.error.error;
            }
            else if (error === null || error === void 0 ? void 0 : error.message) {
                serverMsg = error.message;
            }
            const mensajeFinal = serverMsg
                ? 'Error al sincronizar ' + titulo + ': ' + serverMsg
                : 'Error de comunicación, intente mas tarde!';
            this.showMessageFromControl(mensajeFinal, idControl);
        });
    }
    actualizarCartera() {
        this.catalogService.syncCatalog('cartera', ['cartera']);
    }
    removeSyncronizedItemFromCache(sycronizedItems, cacheName) {
        switch (cacheName) {
            case 'pagos':
                this.removeSyncronizedItemFromCacheItemsGiven(this.pagos, sycronizedItems, cacheName);
                break;
            case 'orders':
                this.removeSyncronizedItemFromCacheItemsGiven(this.orders, sycronizedItems, cacheName);
                break;
            case 'reacciones':
                this.removeSyncronizedItemFromCacheItemsGiven(this.reacciones, sycronizedItems, cacheName);
                break;
            case 'visitas':
                this.removeSyncronizedItemFromCacheItemsGiven(this.visitas, sycronizedItems, cacheName);
                break;
            case 'pedidos':
                this.removeSyncronizedItemFromCacheItemsGiven(this.pedidos, sycronizedItems, cacheName);
                break;
        }
    }
    removeSyncronizedItemFromCacheItemsGiven(items, sycronizedItems, cacheName) {
        sycronizedItems.forEach(syncItem => {
            let idItem = items.findIndex(p => p.key == syncItem.key);
            items.splice(idItem, 1);
        });
        //safe on cache
        this.saveItemsOnCache(items, cacheName);
    }
};
NotificationServices.ctorParameters = () => [
    { type: _storageService__WEBPACK_IMPORTED_MODULE_0__.StorageServices },
    { type: _pagoServices__WEBPACK_IMPORTED_MODULE_1__.PagoServices },
    { type: _userServices__WEBPACK_IMPORTED_MODULE_7__.UserServices },
    { type: _reaccionServices__WEBPACK_IMPORTED_MODULE_6__.ReaccionServices },
    { type: _catalogServices__WEBPACK_IMPORTED_MODULE_5__.CatalogServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_12__.Router },
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_13__.HttpClient },
    { type: _networkServices__WEBPACK_IMPORTED_MODULE_3__.NetworkServices },
    { type: _clientServices__WEBPACK_IMPORTED_MODULE_2__.ClientServices }
];
NotificationServices = (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_14__.Injectable)()
], NotificationServices);



/***/ }),

/***/ 30891:
/*!*******************************************!*\
  !*** ./src/app/services/orderServices.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderServices": () => (/* binding */ OrderServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _networkServices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./networkServices */ 60404);
/* harmony import */ var _storageService__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./storageService */ 75532);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _notificationServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./notificationServices */ 58600);
/* harmony import */ var _catalogServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./catalogServices */ 32881);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _clientServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./clientServices */ 94117);











let OrderServices = class OrderServices {
    constructor(http, networkService, notificationService, storageService, catalogService, route, clientService) {
        this.http = http;
        this.networkService = networkService;
        this.notificationService = notificationService;
        this.storageService = storageService;
        this.catalogService = catalogService;
        this.route = route;
        this.clientService = clientService;
        this.showMessage = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.showStatusMessage = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.busy = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.ordersSetted = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this._clearCurrentOrder = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.online = false;
        this._removeOrderToUpdateFromCache = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.cacheOrderEdited = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this._sendOrderToEdit = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
        this.isEditing = false; //when user press other buton like back or client tab. Used to prevent lost data of current order
        this.networkService.onNetworkChange().subscribe(online => {
            this.online = online;
        });
        this.urlWs = _utils_configUtils__WEBPACK_IMPORTED_MODULE_2__.ConfigUtils.getUrlFromEndPointName('order');
    }
    sendOrderToView(me) {
        this._sendOrderToEdit.next(me);
    }
    onSendOrderToEdit() {
        return this._sendOrderToEdit.asObservable();
    }
    onClearCurrentOrder() {
        return this._clearCurrentOrder.asObservable();
    }
    clearCurrentOrder() {
        this._clearCurrentOrder.next();
    }
    onCacheOrderEdited() {
        return this.cacheOrderEdited.asObservable();
    }
    onRemoveOrderToUpdateFromCache() {
        return this._removeOrderToUpdateFromCache.asObservable();
    }
    onOrdersSetted() {
        return this.ordersSetted.asObservable();
    }
    onBusy() {
        return this.busy.asObservable();
    }
    onShowMessage() {
        return this.showMessage.asObservable();
    }
    onShowStatusMessage() {
        return this.showStatusMessage.asObservable();
    }
    removeOrderFromCache(order) {
        this.notificationService.saveItemOnCache(order, 'orders', true);
    }
    removeOrderToUpdateFromCache() {
        let call = this.storageService.onObjRemoved().subscribe(() => {
            call.unsubscribe();
            this._removeOrderToUpdateFromCache.next();
        });
        this.storageService.removeObject('orderToEdit');
    }
    syncOrders(orders) {
        if (!this.online) {
            this.showMessage.next('Necesita estar conectado a internet para enviar los pedidos!!');
            return;
        }
        const ordersToSync = orders.filter(o => o.toSync);
        if (!ordersToSync || ordersToSync.length === 0) {
            this.showMessage.next('Debe seleccionar al menos un pedido para sincronizar!!');
            return;
        }
        this.busy.next(true);
        this.showStatusMessage.next('Sincronizando pedidos...');
        console.log(this.urlWs);
        let call = this.http.post(this.urlWs, ordersToSync).subscribe(resps => {
            call.unsubscribe();
            this.busy.next(false);
            this.showStatusMessage.next('');
            let i = 0;
            let msgNotSync = '';
            resps.forEach(resp => {
                console.log('resp SAP:');
                console.log(resp);
                if (resp == 'ok')
                    ordersToSync[i].synchronized = true;
                else {
                    ordersToSync[i].synchronized = false;
                    msgNotSync += ordersToSync[i].CodCliente + ' USD ' + orders[i].total + ': ' + resp;
                }
                i++;
            });
            let sycronizedOrders = ordersToSync.filter(o => o.synchronized);
            console.log('Ordenes sincronizadas:');
            console.log(sycronizedOrders);
            this.saveSyncronizedOrdersOnCache(sycronizedOrders);
            //store orders pending to sync
            orders = orders.filter(o => !o.toSync);
            let ordersNotSync = ordersToSync.filter(o => !o.synchronized);
            if (!ordersNotSync || ordersNotSync.length == 0)
                this.showMessage.next('Se han sincronizado los pedidos seleccionados');
            else {
                this.showMessage.next('Al menos una orden no se sincronizó reporte lo siguiente al administrador del sistema: ' + msgNotSync);
                //add orders not syncroniced
                ordersNotSync.forEach(o => orders.push(o));
            }
            //safe on cache
            this.notificationService.saveItemsOnCache(orders, 'orders');
        }, error => {
            var _a, _b, _c;
            console.log(error);
            this.busy.next(false);
            let serverMsg = '';
            if (typeof (error === null || error === void 0 ? void 0 : error.error) === 'string') {
                serverMsg = error.error;
            }
            else if (((_a = error === null || error === void 0 ? void 0 : error.error) === null || _a === void 0 ? void 0 : _a.message) || ((_b = error === null || error === void 0 ? void 0 : error.error) === null || _b === void 0 ? void 0 : _b.Message) || ((_c = error === null || error === void 0 ? void 0 : error.error) === null || _c === void 0 ? void 0 : _c.error)) {
                serverMsg = error.error.message || error.error.Message || error.error.error;
            }
            else if (error === null || error === void 0 ? void 0 : error.message) {
                serverMsg = error.message;
            }
            const mensajeFinal = serverMsg
                ? 'Error al sincronizar: ' + serverMsg
                : 'Error de comunicación, intente mas tarde!';
            this.showMessage.next(mensajeFinal);
        });
    }
    saveSyncronizedOrdersOnCache(syncronizedOrders) {
        const catalogName = 'syncOrders';
        let call = this.storageService.onValueArrived().subscribe(orders => {
            call.unsubscribe();
            if (!orders) {
                orders = {};
                if (!orders.data)
                    orders.data = [];
            }
            syncronizedOrders.forEach(order => {
                //si no existe
                let duplicateOrder = orders.data.find(o => o.key == order.key);
                if (!duplicateOrder)
                    orders.data.unshift(order);
            });
            let call2 = this.storageService.onObjSetted().subscribe(() => {
                call2.unsubscribe();
                let obj = {};
                obj.data = orders;
                this.catalogService.updateCacheCatalog(catalogName, orders);
            });
            this.storageService.setObject(catalogName, orders);
        });
        this.storageService.prepareGetObject(catalogName);
    }
    showSelectedOrderOnOrderPage(slidingItem, order, cacheName, cacheType) {
        slidingItem.close();
        let call = this.storageService.onObjRemoved().subscribe(() => {
            call.unsubscribe();
            this.clientService.selectedClient = this.getClientFromOrder(order);
            let call2 = this.storageService.onObjSetted().subscribe(() => {
                call2.unsubscribe();
                var me = {};
                me.order = order;
                me.cacheType = cacheType;
                this.sendOrderToView(me);
                this.route.navigateByUrl('tabs/order');
            });
            this.storageService.setObject(cacheName, order);
        });
        this.storageService.removeObject(cacheName);
    }
    getClientFromOrder(order) {
        let clients = this.catalogService.getCatalogByName('clients');
        let ms = clients.filter(c => c.id == order.CodCliente).shift();
        return ms;
    }
};
OrderServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient },
    { type: _networkServices__WEBPACK_IMPORTED_MODULE_0__.NetworkServices },
    { type: _notificationServices__WEBPACK_IMPORTED_MODULE_3__.NotificationServices },
    { type: _storageService__WEBPACK_IMPORTED_MODULE_1__.StorageServices },
    { type: _catalogServices__WEBPACK_IMPORTED_MODULE_4__.CatalogServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router },
    { type: _clientServices__WEBPACK_IMPORTED_MODULE_5__.ClientServices }
];
OrderServices = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Injectable)()
], OrderServices);



/***/ }),

/***/ 67225:
/*!******************************************!*\
  !*** ./src/app/services/pagoServices.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PagoServices": () => (/* binding */ PagoServices)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _msg_carteraMsg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../msg/carteraMsg */ 59096);
/* harmony import */ var _utils_numberUtils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/numberUtils */ 35508);



class PagoServices {
    constructor() {
        this._printRecibo = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
    }
    printRecibo(pago) {
        this._printRecibo.next(pago);
    }
    onPrintRecibo() {
        return this._printRecibo.asObservable();
    }
    static getTotalAPagar(facturasAPagar) {
        if (!facturasAPagar)
            return 0;
        var totalAPagar = 0;
        facturasAPagar.forEach(fact => {
            totalAPagar += _msg_carteraMsg__WEBPACK_IMPORTED_MODULE_0__.DocCarteraMsg.getToPayMasProntoPago(fact);
            totalAPagar = _utils_numberUtils__WEBPACK_IMPORTED_MODULE_1__.NumberUtils.round(totalAPagar, 2);
        });
        if (totalAPagar < 0)
            totalAPagar = 0;
        return totalAPagar;
    }
    static setTotalPagado(me) {
        me.totalPagado = 0;
        if (me.tiposPago && me.tiposPago.length > 0) {
            me.tiposPago.forEach(tp => me.totalPagado += tp.monto);
            me.totalPagado = _utils_numberUtils__WEBPACK_IMPORTED_MODULE_1__.NumberUtils.round(me.totalPagado, 2);
        }
    }
}


/***/ }),

/***/ 30265:
/*!********************************************!*\
  !*** ./src/app/services/pedidoServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PedidoServices": () => (/* binding */ PedidoServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 28784);




let PedidoServices = class PedidoServices {
    constructor(http) {
        this.http = http;
    }
    getPedidos(filtro) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('pedido');
        url += '/getByFiltro';
        return this.http.post(url, filtro);
    }
};
PedidoServices.cachePedido = {};
PedidoServices.nuevoPedido = false;
PedidoServices.filtroReporte = {};
PedidoServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient }
];
PedidoServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], PedidoServices);



/***/ }),

/***/ 21316:
/*!*********************************************!*\
  !*** ./src/app/services/pickingServices.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PickingServices": () => (/* binding */ PickingServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);




let PickingServices = class PickingServices {
    constructor(http) {
        this.http = http;
    }
    /**
     * Obtiene el listado de campañas activas desde el endpoint configurado.
     */
    getCampanias() {
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('campania') + '/activas';
        console.log(url);
        return this.http.get(url);
    }
    /**
     * Obtiene las órdenes de fabricación asociadas a una campaña.
     */
    getOfsByCampania(idCampania) {
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('campania') + '/' + idCampania;
        console.log(url);
        return this.http.get(url);
    }
};
PickingServices.currentCampaniaOfs = [];
PickingServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient }
];
PickingServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], PickingServices);



/***/ }),

/***/ 70453:
/*!*******************************************!*\
  !*** ./src/app/services/printServices.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrintServices": () => (/* binding */ PrintServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 52816);




let PrintServices = class PrintServices {
    constructor(route) {
        this.route = route;
        this.doPrint = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    }
    onPrint() {
        return this.doPrint.asObservable();
    }
    print(html) {
        this.route.navigateByUrl('printer'); //nombre de la pagina en donde se imprime
        this.doPrint.next(html);
    }
};
PrintServices.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_1__.Router }
];
PrintServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], PrintServices);



/***/ }),

/***/ 78765:
/*!**********************************************!*\
  !*** ./src/app/services/reaccionServices.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReaccionServices": () => (/* binding */ ReaccionServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _userServices__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./userServices */ 48048);






let ReaccionServices = class ReaccionServices {
    constructor(http, userService) {
        this.http = http;
        this.userService = userService;
        this._clearReaccion = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
        this._editReaccion = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
    }
    clearReaccion() {
        this.reaccion = null;
        this._clearReaccion.next();
    }
    getLotesByCodArticulo(codArticulo) {
        _userServices__WEBPACK_IMPORTED_MODULE_1__.UserServices.logMe.Obs = 'Extrayendo lotes del artículo ' + codArticulo;
        this.userService.log();
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('reacciones');
        url += 'getLotesByCodArticulo/' + codArticulo;
        console.log(url);
        return this.http.get(url);
    }
    onClearReaccion() {
        return this._clearReaccion.asObservable();
    }
    editReaccion() {
        this._editReaccion.next();
    }
    onEditReaccion() {
        return this._editReaccion.asObservable();
    }
    saveReaccion() {
        _userServices__WEBPACK_IMPORTED_MODULE_1__.UserServices.logMe.Obs = 'Guardando Notificación de Fármaco vigilancia';
        this.userService.log();
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('reacciones');
        return this.http.post(url, [this.reaccion]);
    }
};
ReaccionServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient },
    { type: _userServices__WEBPACK_IMPORTED_MODULE_1__.UserServices }
];
ReaccionServices = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)()
], ReaccionServices);



/***/ }),

/***/ 92857:
/*!***************************************************!*\
  !*** ./src/app/services/representanteServices.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RepresentanteServices": () => (/* binding */ RepresentanteServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _catalogServices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./catalogServices */ 32881);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
var RepresentanteServices_1;




let RepresentanteServices = RepresentanteServices_1 = class RepresentanteServices {
    constructor(catalogServices) {
        this.catalogServices = catalogServices;
        this.sCurrentVisita = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    onCurrentVisitaSet() {
        return this.sCurrentVisita.asObservable();
    }
    setCurrentVisita(me) {
        if (me && me.lineas)
            this.sCurrentVisita.next(me);
    }
    setcurrentVisitador() {
        RepresentanteServices_1.currentVisitador = this.catalogServices.getCatalogByName("infoVisitador");
    }
};
RepresentanteServices.ctorParameters = () => [
    { type: _catalogServices__WEBPACK_IMPORTED_MODULE_0__.CatalogServices }
];
RepresentanteServices = RepresentanteServices_1 = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], RepresentanteServices);



/***/ }),

/***/ 28671:
/*!*********************************************!*\
  !*** ./src/app/services/signalrServices.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignalRService": () => (/* binding */ SignalRService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _microsoft_signalr__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @microsoft/signalr */ 77930);
/* harmony import */ var _utils_stringUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/stringUtils */ 93277);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/configUtils */ 52196);





let SignalRService = class SignalRService {
    constructor() {
        this.clientId = _utils_stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.getUnicKey();
        console.log('entro al constructor SignalRService:', this.clientId);
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_1__.ConfigUtils.getStrConfValue("urlSignalR");
        url += '/notificationHub?userId=' + this.clientId;
        this.hubConnection = new _microsoft_signalr__WEBPACK_IMPORTED_MODULE_2__.HubConnectionBuilder()
            .withUrl(url)
            .build();
    }
    startConnection() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__awaiter)(this, void 0, void 0, function* () {
            this.hubConnection
                .start()
                .then(() => console.log('Conexión SignalR iniciada:', this.clientId))
                .catch(err => {
                if (err && err.message && err.message.includes("is not in the 'Disconnected' state"))
                    console.log('Previamente ya se ha establecido la conexión a signalR con el clienID:' + this.clientId);
                else
                    console.error('Error en conexión SignalR:', err);
            });
        });
    }
    listenForMessages(callback) {
        this.hubConnection.on('ReceiveMessage', callback);
    }
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};
SignalRService.ctorParameters = () => [];
SignalRService = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)()
], SignalRService);



/***/ }),

/***/ 14374:
/*!**************************************************!*\
  !*** ./src/app/services/socioNegocioServices.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SocioNegocioServices": () => (/* binding */ SocioNegocioServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);




var eDocType;
(function (eDocType) {
    eDocType["factura"] = "Factura";
    eDocType["notaCredito"] = "Nota Credito";
})(eDocType || (eDocType = {}));
let SocioNegocioServices = class SocioNegocioServices {
    constructor(http) {
        this.http = http;
    }
    getProveedoresPorTipo(tipo) {
        var endPoint = '';
        switch (tipo) {
            case "Factura de Reserva":
                endPoint = 'getProveedoresConFacturasReserva';
                break;
            case "Pedido de Compra":
                endPoint = 'getProveedoresConPedidos';
                break;
        }
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('socioNegocio') + '/' + endPoint;
        console.log(url);
        return this.http.get(url);
    }
    getVentasYPuntos(rucPrincipal) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('socioNegocio');
        url += '/getVentasYPuntosMes/' + rucPrincipal;
        console.log(url);
        return this.http.get(url);
    }
};
SocioNegocioServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient }
];
SocioNegocioServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], SocioNegocioServices);



/***/ }),

/***/ 42091:
/*!******************************************************!*\
  !*** ./src/app/services/solicitudTrasladoService.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SolicitudTrasladoServices": () => (/* binding */ SolicitudTrasladoServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);





let SolicitudTrasladoServices = class SolicitudTrasladoServices {
    constructor(http) {
        this.http = http;
        this.subTransferirComponentesCompleated = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    onTransferirComponentesCompleated() {
        return this.subTransferirComponentesCompleated.asObservable();
    }
    setTransferirComponentesCompleated() {
        this.subTransferirComponentesCompleated.next();
    }
    getSts_OfLiberadas(filtro) {
        console.log(filtro);
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('solicitudTransferencia') + '/getST_OF_Liberadas';
        console.log(url);
        return this.http.post(url, filtro);
    }
    getComponetesConLotesById(id) {
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('solicitudTransferencia') + '/GetComponetesConLotesById/' + id;
        console.log(url);
        return this.http.get(url);
    }
    GetComponetesConLotesByCampania(id) {
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('solicitudTransferencia') + '/GetComponetesConLotesByCampania/' + id;
        console.log(url);
        return this.http.get(url);
    }
};
SolicitudTrasladoServices.currentST = {};
SolicitudTrasladoServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient }
];
SolicitudTrasladoServices = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)()
], SolicitudTrasladoServices);



/***/ }),

/***/ 75532:
/*!********************************************!*\
  !*** ./src/app/services/storageService.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StorageServices": () => (/* binding */ StorageServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_storage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ionic/storage */ 80190);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);




let StorageServices = class StorageServices {
    constructor(storage) {
        this.storage = storage;
        this.valueArrive = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this.objRemoved = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this.objSetted = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this.storage.create();
    }
    onObjSetted() {
        return this.objSetted.asObservable();
    }
    onValueArrived() {
        return this.valueArrive.asObservable();
    }
    onObjRemoved() {
        return this.objRemoved.asObservable();
    }
    setObject(key, value) {
        try {
            this.error = null;
            let obj = JSON.stringify(value);
            //console.log(this.storage);
            let resp = this.storage.set(key, obj);
            //console.log(resp);
            this.objSetted.next();
            return true;
        }
        catch (error) {
            console.log(error);
            this.error = error;
            return false;
        }
    }
    removeObject(key) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            var resp = yield this.storage.remove(key);
            this.objRemoved.next();
        });
    }
    prepareGetObject(key) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            let ms = null;
            //try {
            yield this.storage.create();
            let result = yield this.storage.get(key);
            if (result != null) {
                ms = JSON.parse(result);
            }
            this.valueArrive.next(ms);
            /*}catch (reason) {
                this.error=reason;
                console.log('error from storage services');
                console.log(this.error);
            }*/
        });
    }
    prepareGetObject2(key) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            let ms = null;
            try {
                let result = yield this.storage.get(key);
                if (result != null) {
                    ms = JSON.parse(result);
                }
                return ms;
            }
            catch (reason) {
                this.error = reason;
                console.log('error from storage services');
                console.log(this.error);
            }
        });
    }
    getPendingCacheData() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            yield this.storage.create();
            const orders = (yield this.prepareGetObject2('orders')) || [];
            const pagos = (yield this.prepareGetObject2('pagos')) || [];
            const pedidos = (yield this.prepareGetObject2('pedidos')) || [];
            const visitas = (yield this.prepareGetObject2('visitas')) || [];
            const reacciones = (yield this.prepareGetObject2('reacciones')) || [];
            return {
                orders: Array.isArray(orders) ? orders : [],
                pagos: Array.isArray(pagos) ? pagos : [],
                pedidos: Array.isArray(pedidos) ? pedidos : [],
                visitas: Array.isArray(visitas) ? visitas : [],
                reacciones: Array.isArray(reacciones) ? reacciones : []
            };
        });
    }
};
StorageServices.ctorParameters = () => [
    { type: _ionic_storage__WEBPACK_IMPORTED_MODULE_0__.Storage }
];
StorageServices = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()
], StorageServices);



/***/ }),

/***/ 30884:
/*!*****************************************!*\
  !*** ./src/app/services/tabServices.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TabServices": () => (/* binding */ TabServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 92218);



let TabServices = class TabServices {
    constructor() {
        this._marcAsTouched = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    }
    marcAsTouched(tabTitle) {
        this._marcAsTouched.next(tabTitle);
    }
    onMarcAsTouched() {
        return this._marcAsTouched.asObservable();
    }
};
TabServices.ctorParameters = () => [];
TabServices = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)()
], TabServices);



/***/ }),

/***/ 48048:
/*!******************************************!*\
  !*** ./src/app/services/userServices.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserServices": () => (/* binding */ UserServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
var UserServices_1;





let UserServices = UserServices_1 = class UserServices {
    constructor(http) {
        this.http = http;
        this.changeUser = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
        this.moduloAutorizadoSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    static bodegaPorDefectoMAT() {
        if (!UserServices_1.codBodegaPorDefecto || !UserServices_1.codBodegaPorDefecto.toLowerCase().includes('mat'))
            return 'El usuario no tiene asignada bodega de materia prima por defecto!!. No se puede continuar con la transacción';
        return 'ok';
    }
    onChangeUser() {
        return this.changeUser.asObservable();
    }
    setNewUser(user) {
        this.changeUser.next(user);
    }
    onModuloAutorizado() {
        return this.moduloAutorizadoSubject.asObservable();
    }
    setModuloAutorizado(modulo) {
        UserServices_1.moduloAutorizado = modulo;
        this.moduloAutorizadoSubject.next(modulo);
    }
    getCodBodegaPorDefecto() {
        if (this.currentUser.GruposDirectorioActivo && this.currentUser.GruposDirectorioActivo.length > 0) {
            if (this.currentUser.GruposDirectorioActivo.includes('PlantaPifo') && this.currentUser.GruposDirectorioActivo.includes('Bodega'))
                return 'MAT1';
            if (this.currentUser.GruposDirectorioActivo.includes('PlantaPifo') && this.currentUser.GruposDirectorioActivo.includes('ControlCalidad'))
                return 'CC1';
            if (this.currentUser.GruposDirectorioActivo.includes('PlantaPuembo') && this.currentUser.GruposDirectorioActivo.includes('Bodega'))
                return 'MAT2';
            if (this.currentUser.GruposDirectorioActivo.includes('PlantaPuembo') && this.currentUser.GruposDirectorioActivo.includes('ControlCalidad'))
                return 'CC2';
        }
        return null;
    }
    esUsuarioPublicoFarmacoVigilancia() {
        if (!this.currentUser)
            return true;
        return false;
    }
    //se registra en el log el usuario logeado con la observacion puesta en UserServices.logMe.Obs
    log(msg = null) {
        if (UserServices_1.moduloAutorizado)
            msg = 'Modulo ' + UserServices_1.moduloAutorizado + ': ' + msg;
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('user') + '/log';
        if (this.currentUser) {
            UserServices_1.logMe.userName = this.currentUser.Nombre;
        }
        UserServices_1.logMe.AppName = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.appName;
        if (msg)
            UserServices_1.logMe.Obs = msg;
        this.http.post(url, UserServices_1.logMe).subscribe(resp => {
            // console.log("Respuesta Log:",resp);
        }, error => {
            if (error)
                console.log(error);
        });
    }
};
UserServices.logMe = {};
UserServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient }
];
UserServices = UserServices_1 = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)()
], UserServices);



/***/ }),

/***/ 49829:
/*!*****************************************************!*\
  !*** ./src/app/services/vendedorNegocioServices.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VendedorServices": () => (/* binding */ VendedorServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _userServices__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./userServices */ 48048);





var eDocType;
(function (eDocType) {
    eDocType["factura"] = "Factura";
    eDocType["notaCredito"] = "Nota Credito";
})(eDocType || (eDocType = {}));
let VendedorServices = class VendedorServices {
    constructor(http, userService) {
        this.http = http;
        this.userService = userService;
    }
    getPagosEfectivo() {
        var codVendedor = this.userService.currentUser.IdVendor;
        const url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('vendedor') + '/getPagosEfectivoByCodVendedor/' + codVendedor;
        console.log(url);
        return this.http.get(url);
    }
};
VendedorServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient },
    { type: _userServices__WEBPACK_IMPORTED_MODULE_1__.UserServices }
];
VendedorServices = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)()
], VendedorServices);



/***/ }),

/***/ 92444:
/*!********************************************!*\
  !*** ./src/app/services/visitaServices.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VisitaServices": () => (/* binding */ VisitaServices)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/configUtils */ 52196);
/* harmony import */ var _representanteServices__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./representanteServices */ 92857);





let VisitaServices = class VisitaServices {
    constructor(http, representanteServices) {
        this.http = http;
        this.representanteServices = representanteServices;
    }
    getVisitas(filtro) {
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('visitador');
        url += '/getVisitasByIdCicloYEmail';
        console.log(url);
        console.log(filtro);
        return this.http.post(url, filtro);
    }
    getLineasVisita(visita) {
        if (!visita || !visita.tipo || !visita.idVisita)
            return null;
        let url = _utils_configUtils__WEBPACK_IMPORTED_MODULE_0__.ConfigUtils.getUrlFromEndPointName('visitador');
        url += '/getLineasVisitaById/' + visita.idVisita + '/' + visita.tipo;
        console.log(url);
        return this.http.get(url);
    }
};
VisitaServices.cacheVisita = {};
VisitaServices.currentRuta = {};
VisitaServices.filtroReporte = {};
VisitaServices.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient },
    { type: _representanteServices__WEBPACK_IMPORTED_MODULE_1__.RepresentanteServices }
];
VisitaServices = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)()
], VisitaServices);



/***/ }),

/***/ 52196:
/*!**************************************!*\
  !*** ./src/app/utils/configUtils.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigUtils": () => (/* binding */ ConfigUtils)
/* harmony export */ });
/* harmony import */ var _assets_config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/config */ 84386);

class ConfigUtils {
    static getUrlFromEndPointName(endPointName) {
        let endPoints = _assets_config__WEBPACK_IMPORTED_MODULE_0__["default"].filter(c => c.name == 'urlWebServices').shift();
        if (endPoints && Array.isArray(endPoints.value)) {
            let endPoint = endPoints.value.filter(ep => ep.endPointName == endPointName).shift();
            if (endPoint)
                return endPoint.url;
        }
        return null;
    }
    static getStrConfValue(confName) {
        let confItem = _assets_config__WEBPACK_IMPORTED_MODULE_0__["default"].filter(c => c.name == confName).shift();
        if (confItem && (typeof confItem.value === 'string')) {
            return confItem.value;
        }
        return null;
    }
}
ConfigUtils.appName = 'JB - Mobile';


/***/ }),

/***/ 70022:
/*!**************************************!*\
  !*** ./src/app/utils/globalUtils.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GlobalUtils": () => (/* binding */ GlobalUtils)
/* harmony export */ });
class GlobalUtils {
    static sleep(tiempoEnMiliseg) {
        return new Promise(resolve => setTimeout(resolve, tiempoEnMiliseg));
    }
}


/***/ }),

/***/ 35508:
/*!**************************************!*\
  !*** ./src/app/utils/numberUtils.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NumberUtils": () => (/* binding */ NumberUtils)
/* harmony export */ });
/* harmony import */ var _stringUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stringUtils */ 93277);

class NumberUtils {
    static transform(value) {
        //fx(1094345) -> 10.943.45
        let me = _stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.setThousandSeparator(value);
        //fx(10.943.45) -> 10.943,45
        let matrix = me.split('.');
        let ms = '';
        let i = 0;
        matrix.forEach(item => {
            if (i > 0)
                ms += (item.length == 2) ? ',' : '.';
            ms += item;
            i++;
        });
        return ms;
    }
    static round(me, numDecimales) {
        const ms = Number(me).toFixed(numDecimales);
        return Number(ms);
    }
}


/***/ }),

/***/ 7564:
/*!**************************************!*\
  !*** ./src/app/utils/objectUtils.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ObjectUtils": () => (/* binding */ ObjectUtils)
/* harmony export */ });
class ObjectUtils {
    static getObjectCopy(obj) {
        let strObj = JSON.stringify(obj);
        return JSON.parse(strObj);
    }
}


/***/ }),

/***/ 93277:
/*!**************************************!*\
  !*** ./src/app/utils/stringUtils.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StringUtils": () => (/* binding */ StringUtils)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 3184);
var StringUtils_1;


let StringUtils = StringUtils_1 = class StringUtils {
    static contains(texto, textoBusqueda) {
        if (texto && texto.indexOf(textoBusqueda) == 0)
            return true;
        return false;
    }
    static quitarTildes(me) {
        let ms = me.replace('á', 'a');
        ms = me.replace('é', 'e');
        ms = me.replace('í', 'i');
        ms = me.replace('ó', 'o');
        ms = me.replace('ú', 'u');
        ms = me.replace('ñ', 'n');
        ms = me.replace('Á', 'A');
        ms = me.replace('É', 'E');
        ms = me.replace('Í', 'I');
        ms = me.replace('Ó', 'O');
        ms = me.replace('Ú', 'U');
        ms = me.replace('Ñ', 'N');
        return ms;
    }
    static getTwoDigitNumber(me) {
        if (me < 10) {
            return '0' + me;
        }
        return me;
    }
    static getCurrentDate(onlyDate = false, formato24horas = false) {
        const year = new Date().getFullYear();
        const month = StringUtils_1.getTwoDigitNumber(new Date().getMonth() + 1);
        const day = StringUtils_1.getTwoDigitNumber(new Date().getDate());
        var time = new Date().toLocaleTimeString();
        if (formato24horas)
            time = new Date().toLocaleTimeString('es-EC', { hour12: false });
        let ms = year + '-' + month + '-' + day;
        if (!onlyDate)
            ms += ' ' + time;
        return ms;
    }
    static getCurrent24hDate(onlyDate = false) {
        const fecha = new Date();
        console.log(fecha);
        // Convertir a formato 'YYYY-MM-DD HH:MM:SS'
        const ms = fecha.toISOString().slice(0, 19).replace("T", " ");
        return ms;
    }
    static setThousandSeparator(value) {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
    static getUnicKey() {
        return '_' + Math.random().toString(36).substr(2, 9);
    }
};
StringUtils = StringUtils_1 = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Injectable)()
], StringUtils);



/***/ }),

/***/ 84386:
/*!******************************!*\
  !*** ./src/assets/config.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
//local
// const url = "dev.jbp.com.ec";
// const urlVmf = "localhost:3000";
// const urlAppWeb = "apptest.jbp.com.ec" || "localhost:4200";
// //const urlSignalR="http://localhost:5002";
// const urlSignalR = "http://signalr.jbp.com.ec";
//pruebas
/*const url="test.jbp.com.ec";
const urlVmf="servicesvmftest.jbp.com.ec";
const urlAppWeb="apptest.jbp.com.ec";
const urlSignalR="http://signalr.jbp.com.ec";*/
//produccion Ventas
// const url = "services.jbp.com.ec";
// const urlVmf = "servicesvmf.jbp.com.ec";
// const urlAppWeb = "app.jbp.com.ec";
// const urlSignalR = "http://signalr.jbp.com.ec";
//produccion Bodega
const url = "services2.jbp.com.ec";
const urlVmf = "servicesvmf.jbp.com.ec";
const urlAppWeb = "app.jbp.com.ec";
const urlSignalR = "http://signalr.jbp.com.ec";
//produccion pesaje
/*const url="services3.jbp.com.ec";
const urlVmf="servicesvmf.jbp.com.ec";
//const urlAppWeb="app.jbp.com.ec";
const urlAppWeb="apptest.jbp.com.ec";
const urlSignalR="http://signalr.jbp.com.ec";*/
const conf = [
    {
        "name": "urlWebServices",
        "value": [
            {
                "endPointName": "cartera",
                "url": "http://" + url + "/api/vendor/getCarteraByCodVendedor"
            },
            {
                "endPointName": "vendedor",
                "url": "http://" + url + "/api/vendor/"
            },
            {
                "endPointName": "clients",
                "url": "http://" + url + "/api/socioNegocio/getBycodVendedor"
            },
            {
                "endPointName": "socioNegocio",
                "url": "http://" + url + "/api/socioNegocio"
            },
            {
                "endPointName": "products",
                "url": "http://" + url + "/api/product/getSellProducts"
            },
            {
                "endPointName": "order",
                "url": "http://" + url + "/api/orden"
            },
            {
                "endPointName": "pago",
                "url": "http://" + url + "/api/pago"
            },
            {
                "endPointName": "syncOrders",
                "url": "http://" + url + "/api/orden/getOrdersByVendor"
            },
            {
                "endPointName": "banks",
                "url": "http://" + url + "/api/catalogos/getbancosecuador"
            },
            {
                "endPointName": "reacciones",
                "url": "http://" + url + "/api/reacciones/"
            },
            {
                "endPointName": "catalogReacciones",
                "url": "http://" + url + "/api/reacciones/getCatalogos"
            },
            {
                "endPointName": "catalogProveedoresEM",
                "url": "http://" + url + "/api/socioNegocio/getProveedoresEM"
            },
            {
                "endPointName": "bodega",
                "url": "http://" + url + "/api/bodega"
            },
            {
                "endPointName": "entradaMercanciaCompra",
                "url": "http://" + url + "/api/EntradaMercanciaCompra"
            },
            {
                "endPointName": "user",
                "url": "http://" + url + "/api/user"
            },
            {
                "endPointName": "bodegasConUbicaciones",
                "url": "http://" + url + "/api/bodega/getBodegasConUbicaciones"
            },
            {
                "endPointName": "bodegas",
                "url": "http://" + url + "/api/bodega/getBodegas"
            },
            {
                "endPointName": "ubicaciones",
                "url": "http://" + url + "/api/bodega/getUbicaciones"
            },
            {
                "endPointName": "transferenciaStock",
                "url": "http://" + url + "/api/tsUbicaciones"
            },
            {
                "endPointName": "tsFromPesajeToMat",
                "url": "http://" + url + "/api/tsFromPesajeToMat"
            },
            {
                "endPointName": "tsFromST",
                "url": "http://" + url + "/api/tsFromST"
            },
            {
                "endPointName": "solicitudTransferencia",
                "url": "http://" + url + "/api/st"
            },
            {
                "endPointName": "campania",
                "url": "http://" + url + "/api/of/campania"
            },
            {
                "endPointName": "urlConsultaLoteArticulo",
                "url": "http://" + urlAppWeb + "/consultaLote?lote="
            },
            {
                "endPointName": "urlConsultaUbicacion",
                "url": "http://" + urlAppWeb + "/consultaUbicacion?ubicacion="
            },
            {
                "endPointName": "infoVisitador",
                "url": "http://" + urlVmf + "/visitador/getByMail"
            },
            {
                "endPointName": "visitador",
                "url": "http://" + urlVmf + "/visitador"
            },
            {
                "endPointName": "visitas",
                "url": "http://" + urlVmf + "/visitador/saveVisitas"
            },
            {
                "endPointName": "pedidos",
                "url": "http://" + urlVmf + "/pedido/savePedidos"
            },
            {
                "endPointName": "visitasPendientes",
                "url": "http://" + urlVmf + "/visitador/getVisitasPendientesByEmailRepresentante"
            },
            {
                "endPointName": "visitasCicloAnterior",
                "url": "http://" + urlVmf + "/visitador/getVisitasCicloAnteriorByEmailRepresentante"
            },
            {
                "endPointName": "pedido",
                "url": "http://" + urlVmf + "/pedido"
            },
            {
                "endPointName": "pedidosPorRepresentante",
                "url": "http://" + urlVmf + "/pedido/getByEmailRepresentante"
            },
            {
                "endPointName": "medicos",
                "url": "http://" + urlVmf + "/medico/getByEmailRepresentante"
            },
            {
                "endPointName": "farmacias",
                "url": "http://" + urlVmf + "/farmacia/getByEmailRepresentante"
            },
            {
                "endPointName": "espaciosContratados",
                "url": "http://" + urlVmf + "/farmacia/getEspaciosContratados"
            },
            {
                "endPointName": "inventario",
                "url": "http://" + urlVmf + "/articulo/getInventarioByEmailRepresentante"
            },
            {
                "endPointName": "articulosVenta",
                "url": "http://" + urlVmf + "/articulo/getArticulosVenta"
            },
            {
                "endPointName": "articulosCompetencia",
                "url": "http://" + urlVmf + "/articulo/getArticulosCompetencia"
            },
            {
                "endPointName": "materialPromocional",
                "url": "http://" + urlVmf + "/articulo/getMaterialPromocional"
            },
            {
                "endPointName": "distribuidores",
                "url": "http://" + urlVmf + "/distribuidor/getall"
            },
            {
                "endPointName": "ciclos",
                "url": "http://" + urlVmf + "/ciclo/getCiclos"
            },
            {
                "endPointName": "especialidades",
                "url": "http://" + urlVmf + "/articulo/getEspecialidades"
            },
        ]
    },
    {
        "name": "masterPwd",
        "value": "AtLsV971*"
    },
    {
        "name": "urlSignalR",
        "value": urlSignalR
    }
];
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (conf);


/***/ }),

/***/ 92340:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "environment": () => (/* binding */ environment)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ 14431:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 68150);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 36747);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 92340);




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.enableProdMode)();
}
(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_3__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule)
    .catch(err => console.log(err));


/***/ }),

/***/ 50863:
/*!******************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \******************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./ion-accordion_2.entry.js": [
		70079,
		"common",
		"node_modules_ionic_core_dist_esm_ion-accordion_2_entry_js"
	],
	"./ion-action-sheet.entry.js": [
		25593,
		"common",
		"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
	],
	"./ion-alert.entry.js": [
		13225,
		"common",
		"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
	],
	"./ion-app_8.entry.js": [
		4812,
		"common",
		"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
	],
	"./ion-avatar_3.entry.js": [
		86655,
		"common",
		"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
	],
	"./ion-back-button.entry.js": [
		44856,
		"common",
		"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
	],
	"./ion-backdrop.entry.js": [
		13059,
		"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
	],
	"./ion-breadcrumb_2.entry.js": [
		58648,
		"common",
		"node_modules_ionic_core_dist_esm_ion-breadcrumb_2_entry_js"
	],
	"./ion-button_2.entry.js": [
		98308,
		"common",
		"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
	],
	"./ion-card_5.entry.js": [
		44690,
		"common",
		"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
	],
	"./ion-checkbox.entry.js": [
		64090,
		"common",
		"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
	],
	"./ion-chip.entry.js": [
		36214,
		"common",
		"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
	],
	"./ion-col_3.entry.js": [
		69447,
		"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
	],
	"./ion-datetime_3.entry.js": [
		79689,
		"common",
		"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
	],
	"./ion-fab_3.entry.js": [
		18840,
		"common",
		"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
	],
	"./ion-img.entry.js": [
		40749,
		"node_modules_ionic_core_dist_esm_ion-img_entry_js"
	],
	"./ion-infinite-scroll_2.entry.js": [
		69667,
		"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
	],
	"./ion-input.entry.js": [
		83288,
		"common",
		"node_modules_ionic_core_dist_esm_ion-input_entry_js"
	],
	"./ion-item-option_3.entry.js": [
		35473,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
	],
	"./ion-item_8.entry.js": [
		53634,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
	],
	"./ion-loading.entry.js": [
		22855,
		"common",
		"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
	],
	"./ion-menu_3.entry.js": [
		495,
		"common",
		"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
	],
	"./ion-modal.entry.js": [
		58737,
		"common",
		"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
	],
	"./ion-nav_2.entry.js": [
		99632,
		"common",
		"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
	],
	"./ion-picker-column-internal.entry.js": [
		54446,
		"common",
		"node_modules_ionic_core_dist_esm_ion-picker-column-internal_entry_js"
	],
	"./ion-picker-internal.entry.js": [
		32275,
		"node_modules_ionic_core_dist_esm_ion-picker-internal_entry_js"
	],
	"./ion-popover.entry.js": [
		48050,
		"common",
		"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
	],
	"./ion-progress-bar.entry.js": [
		18994,
		"common",
		"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
	],
	"./ion-radio_2.entry.js": [
		23592,
		"common",
		"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
	],
	"./ion-range.entry.js": [
		35454,
		"common",
		"node_modules_ionic_core_dist_esm_ion-range_entry_js"
	],
	"./ion-refresher_2.entry.js": [
		290,
		"common",
		"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
	],
	"./ion-reorder_2.entry.js": [
		92666,
		"common",
		"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
	],
	"./ion-ripple-effect.entry.js": [
		64816,
		"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
	],
	"./ion-route_4.entry.js": [
		45534,
		"common",
		"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
	],
	"./ion-searchbar.entry.js": [
		94902,
		"common",
		"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
	],
	"./ion-segment_2.entry.js": [
		91938,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
	],
	"./ion-select_3.entry.js": [
		14832,
		"common",
		"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
	],
	"./ion-slide_2.entry.js": [
		90668,
		"node_modules_ionic_core_dist_esm_ion-slide_2_entry_js"
	],
	"./ion-spinner.entry.js": [
		61624,
		"common",
		"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
	],
	"./ion-split-pane.entry.js": [
		19989,
		"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
	],
	"./ion-tab-bar_2.entry.js": [
		28902,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
	],
	"./ion-tab_2.entry.js": [
		70199,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
	],
	"./ion-text.entry.js": [
		48395,
		"common",
		"node_modules_ionic_core_dist_esm_ion-text_entry_js"
	],
	"./ion-textarea.entry.js": [
		96357,
		"common",
		"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
	],
	"./ion-toast.entry.js": [
		38268,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
	],
	"./ion-toggle.entry.js": [
		15269,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
	],
	"./ion-virtual-scroll.entry.js": [
		32875,
		"node_modules_ionic_core_dist_esm_ion-virtual-scroll_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 50863;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 79259:
/*!***********************************************!*\
  !*** ./src/app/app.component.scss?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = ".title {\n  font-size: 16px;\n  font-weight: bold;\n  text-align: center;\n}\n\n.subtitle {\n  font-size: 11px;\n  font-weight: lighter;\n  text-align: center;\n}\n\n.pruebas {\n  background-color: #43064b;\n  color: white;\n  text-align: center;\n}\n\nion-col {\n  text-align: center;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFwcC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0FBQ0o7O0FBQ0E7RUFDSSxlQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtBQUVKOztBQUFBO0VBQ0kseUJBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7QUFHSjs7QUFEQTtFQUNJLGtCQUFBO0FBSUoiLCJmaWxlIjoiYXBwLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnRpdGxle1xuICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG4uc3VidGl0bGV7XG4gICAgZm9udC1zaXplOiAxMXB4O1xuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cbi5wcnVlYmFze1xuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYig2NywgNiwgNzUpO1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5pb24tY29sIHtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59Il19 */";

/***/ }),

/***/ 53878:
/*!********************************************************************************!*\
  !*** ./src/app/components/busca-bodega/busca-bodega.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJidXNjYS1ib2RlZ2EuY29tcG9uZW50LnNjc3MifQ== */";

/***/ }),

/***/ 10996:
/*!******************************************************************************!*\
  !*** ./src/app/components/client-info/client-info.component.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = ".title {\n  font-size: 20px;\n}\n\n.subTitle {\n  font-weight: lighter;\n  font-size: 16px;\n  color: black;\n}\n\n.showDetail {\n  color: #0d89fd;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNsaWVudC1pbmZvLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZUFBQTtBQUNKOztBQUNBO0VBQ0ksb0JBQUE7RUFDQSxlQUFBO0VBQ0EsWUFBQTtBQUVKOztBQUFBO0VBQ0ksY0FBQTtBQUdKIiwiZmlsZSI6ImNsaWVudC1pbmZvLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnRpdGxle1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbn1cbi5zdWJUaXRsZXtcbiAgICBmb250LXdlaWdodDogbGlnaHRlcjtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgY29sb3I6IGJsYWNrO1xufVxuLnNob3dEZXRhaWx7XG4gICAgY29sb3I6IHJnYigxMywgMTM3LCAyNTMpXG59Il19 */";

/***/ }),

/***/ 75413:
/*!********************************************************************!*\
  !*** ./src/app/components/header/header.component.scss?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "div {\n  padding-right: 10px;\n}\n\n.online {\n  text-align: right;\n  color: #58d814;\n  font-size: 14px;\n}\n\n.offline {\n  text-align: right;\n  color: red;\n  font-size: 14px;\n}\n\n.text {\n  padding-left: 5px;\n  font-weight: 400;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImhlYWRlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLG1CQUFBO0FBQ0o7O0FBQ0E7RUFDSSxpQkFBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0FBRUo7O0FBQUE7RUFDSSxpQkFBQTtFQUNBLFVBQUE7RUFDQSxlQUFBO0FBR0o7O0FBREE7RUFDSSxpQkFBQTtFQUNBLGdCQUFBO0FBSUoiLCJmaWxlIjoiaGVhZGVyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiZGl2e1xuICAgIHBhZGRpbmctcmlnaHQ6IDEwcHg7XG59XG4ub25saW5le1xuICAgIHRleHQtYWxpZ246IHJpZ2h0OyBcbiAgICBjb2xvcjojNThkODE0O1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbn1cbi5vZmZsaW5le1xuICAgIHRleHQtYWxpZ246IHJpZ2h0OyBcbiAgICBjb2xvcjpyZWQ7XG4gICAgZm9udC1zaXplOiAxNHB4O1xufVxuLnRleHR7XG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XG4gICAgZm9udC13ZWlnaHQ6NDAwO1xufSJdfQ== */";

/***/ }),

/***/ 48638:
/*!**********************************************************************!*\
  !*** ./src/app/components/loading/loading.component.scss?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJsb2FkaW5nLmNvbXBvbmVudC5zY3NzIn0= */";

/***/ }),

/***/ 73985:
/*!**************************************************************************!*\
  !*** ./src/app/components/pago-item/pago-item.component.scss?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "#contenedor {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n}\n\n.doc {\n  font-size: 14px;\n}\n\n.docEnfasis {\n  color: #052663;\n  font-weight: normal;\n}\n\n.docEnfasis2 {\n  font-size: 14px;\n  color: #771e83;\n  font-weight: normal;\n}\n\n.docEnfasis3 {\n  font-size: 14px;\n  color: #1b8142;\n  font-weight: normal;\n}\n\n.docEnfasis4 {\n  font-size: 14px;\n  color: #ad3e11;\n  font-weight: normal;\n}\n\n.saldo {\n  font-size: 14px;\n  color: #d30f4a;\n  font-weight: bold;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBhZ28taXRlbS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGFBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFDSjs7QUFDQTtFQUNJLGVBQUE7QUFFSjs7QUFBQTtFQUNJLGNBQUE7RUFDQSxtQkFBQTtBQUdKOztBQURBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtBQUlKOztBQUZBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtBQUtKOztBQUhBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtBQU1KOztBQUpBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7RUFDQSxpQkFBQTtBQU9KIiwiZmlsZSI6InBhZ28taXRlbS5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIiNjb250ZW5lZG9yIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgZmxleC13cmFwOiB3cmFwO1xufVxuLmRvY3tcbiAgICBmb250LXNpemU6IDE0cHg7XG59XG4uZG9jRW5mYXNpc3tcbiAgICBjb2xvcjogcmdiKDUsIDM4LCA5OSk7XG4gICAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbn1cbi5kb2NFbmZhc2lzMntcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgY29sb3I6IHJnYigxMTksIDMwLCAxMzEpO1xuICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG59XG4uZG9jRW5mYXNpczN7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGNvbG9yOiByZ2IoMjcsIDEyOSwgNjYpO1xuICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG59XG4uZG9jRW5mYXNpczR7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGNvbG9yOiByZ2IoMTczLCA2MiwgMTcpO1xuICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG59XG4uc2FsZG97XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGNvbG9yOiByZ2IoMjExLCAxNSwgNzQpO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufSJdfQ== */";

/***/ }),

/***/ 77790:
/*!********************************************************************************!*\
  !*** ./src/app/components/product-info/product-info.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = ".title {\n  font-size: 20px;\n  padding-top: 30px;\n}\n\n.subTitle {\n  font-weight: lighter;\n  font-size: 18px;\n  color: black;\n}\n\n.stockOk {\n  font-size: 18px;\n  color: green;\n}\n\n.noStock {\n  font-size: 18px;\n  color: red;\n}\n\n.lote {\n  font-weight: lighter;\n  font-size: 14px;\n  color: black;\n  padding-left: 20px;\n}\n\n.tablaResumen {\n  padding-bottom: 10px;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  font-size: 12px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInByb2R1Y3QtaW5mby5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0ksb0JBQUE7RUFDQSxlQUFBO0VBQ0EsWUFBQTtBQUVKOztBQUFBO0VBQ0ksZUFBQTtFQUNBLFlBQUE7QUFHSjs7QUFEQTtFQUNJLGVBQUE7RUFDQSxVQUFBO0FBSUo7O0FBRkE7RUFDSSxvQkFBQTtFQUNBLGVBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7QUFLSjs7QUFGQTtFQUNJLG9CQUFBO0FBS0o7O0FBSEE7RUFDSSxpQkFBQTtFQUNBLGVBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0FBTUo7O0FBSkE7RUFDSSxlQUFBO0VBQ0EsNkJBQUE7QUFPSjs7QUFMQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQVFKOztBQUxBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0FBUUo7O0FBTkE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFTSiIsImZpbGUiOiJwcm9kdWN0LWluZm8uY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIudGl0bGV7XG4gICAgZm9udC1zaXplOiAyMHB4O1xuICAgIHBhZGRpbmctdG9wOiAzMHB4O1xufVxuLnN1YlRpdGxle1xuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xuICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICBjb2xvcjogYmxhY2s7XG59XG4uc3RvY2tPa3tcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgY29sb3I6IGdyZWVuO1xufVxuLm5vU3RvY2t7XG4gICAgZm9udC1zaXplOiAxOHB4O1xuICAgIGNvbG9yOiByZWQ7XG59XG4ubG90ZXtcbiAgICBmb250LXdlaWdodDogbGlnaHRlcjtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIHBhZGRpbmctbGVmdDogMjBweDtcbn1cblxuLnRhYmxhUmVzdW1lbntcbiAgICBwYWRkaW5nLWJvdHRvbToxMHB4O1xufVxuLnRhYmxhUmVzdW1lbiB0YWJsZXtcbiAgICBwYWRkaW5nLXRvcDogMjBweDtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgYm9yZGVyLWJvdHRvbTogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbiAgICBib3JkZXItcmlnaHQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XG59XG4udGFibGFSZXN1bWVuIHRoZWFke1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xufVxuLnRhYmxhUmVzdW1lbiB0cntcbiAgICBmb250LXNpemU6IDEwcHg7XG4gICAgYm9yZGVyLXRvcDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbn1cblxuLnRhYmxhUmVzdW1lbiB0aHtcbiAgICBwYWRkaW5nLWxlZnQ6IDVweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XG4gICAgYm9yZGVyLWxlZnQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XG59XG4udGFibGFSZXN1bWVuIHRke1xuICAgIHBhZGRpbmctbGVmdDogNXB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcbiAgICBib3JkZXItbGVmdDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbn1cbiJdfQ== */";

/***/ }),

/***/ 35962:
/*!********************************************************************************!*\
  !*** ./src/app/components/progress-kpi/progress-kpi.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = ".contenedorPadre {\n  padding-left: 20px;\n  padding-right: 20px;\n  padding-bottom: 5px;\n}\n\n.contenedor {\n  padding-left: 20px;\n  padding-top: 5px;\n  padding-bottom: 5px;\n  border-radius: 15px;\n  height: 10px;\n}\n\n.label {\n  font-weight: 700;\n  font-size: 16px;\n  color: white;\n  padding-top: 15px;\n}\n\n.porcentaje {\n  text-align: right;\n  vertical-align: bottom;\n  font-size: 18px;\n  font-weight: bold;\n  padding-bottom: 5px;\n}\n\n.progressBar {\n  border-radius: 15px;\n  background: #666;\n}\n\n.valor {\n  font-size: 30px;\n  font-weight: 600;\n  color: white;\n}\n\n.meta {\n  font-size: 12px;\n  color: white;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInByb2dyZXNzLWtwaS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtBQUNKOztBQUNBO0VBQ0ksa0JBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxZQUFBO0FBRUo7O0FBQUE7RUFDSSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxZQUFBO0VBQ0EsaUJBQUE7QUFHSjs7QUFEQTtFQUNJLGlCQUFBO0VBQ0Esc0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtBQUlKOztBQUZBO0VBQ0ksbUJBQUE7RUFDQSxnQkFBQTtBQUtKOztBQUhBO0VBQ0ksZUFBQTtFQUNBLGdCQUFBO0VBQ0EsWUFBQTtBQU1KOztBQUpBO0VBQ0ksZUFBQTtFQUNBLFlBQUE7QUFPSiIsImZpbGUiOiJwcm9ncmVzcy1rcGkuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY29udGVuZWRvclBhZHJle1xuICAgIHBhZGRpbmctbGVmdDogMjBweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAyMHB4O1xuICAgIHBhZGRpbmctYm90dG9tOiA1cHg7XG59XG4uY29udGVuZWRvcntcbiAgICBwYWRkaW5nLWxlZnQ6IDIwcHg7XG4gICAgcGFkZGluZy10b3A6IDVweDtcbiAgICBwYWRkaW5nLWJvdHRvbTogNXB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XG4gICAgaGVpZ2h0OiAxMHB4O1xufVxuLmxhYmVse1xuICAgIGZvbnQtd2VpZ2h0OjcwMDtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIHBhZGRpbmctdG9wOiAxNXB4O1xufVxuLnBvcmNlbnRhamV7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG4gICAgdmVydGljYWwtYWxpZ246IGJvdHRvbTtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgcGFkZGluZy1ib3R0b206IDVweDtcbn1cbi5wcm9ncmVzc0JhcntcbiAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgIGJhY2tncm91bmQ6ICM2NjY7XG59XG4udmFsb3J7XG4gICAgZm9udC1zaXplOiAzMHB4O1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgY29sb3I6IHdoaXRlO1xufVxuLm1ldGF7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiB3aGl0ZTtcbn0iXX0= */";

/***/ }),

/***/ 30123:
/*!***************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-doc-origen/escoger-doc-origen.component.scss?ngResource ***!
  \***************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = ".tablaResumen {\n  padding-top: 20px;\n  padding-bottom: 10px;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  font-size: 12px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImVzY29nZXItZG9jLW9yaWdlbi5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGlCQUFBO0VBQ0Esb0JBQUE7QUFDSjs7QUFDQTtFQUNJLGlCQUFBO0VBQ0EsZUFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7QUFFSjs7QUFBQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQUdKOztBQURBO0VBQ0ksZUFBQTtFQUNBLDZCQUFBO0FBSUo7O0FBREE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFJSjs7QUFGQTtFQUNJLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSw4QkFBQTtBQUtKIiwiZmlsZSI6ImVzY29nZXItZG9jLW9yaWdlbi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi50YWJsYVJlc3VtZW57XG4gICAgcGFkZGluZy10b3A6MjBweDtcbiAgICBwYWRkaW5nLWJvdHRvbToxMHB4O1xufVxuLnRhYmxhUmVzdW1lbiB0YWJsZXtcbiAgICBwYWRkaW5nLXRvcDogMjBweDtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgYm9yZGVyLWJvdHRvbTogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbiAgICBib3JkZXItcmlnaHQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XG59XG4udGFibGFSZXN1bWVuIHRoZWFke1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xufVxuLnRhYmxhUmVzdW1lbiB0cntcbiAgICBmb250LXNpemU6IDEwcHg7XG4gICAgYm9yZGVyLXRvcDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbn1cblxuLnRhYmxhUmVzdW1lbiB0aHtcbiAgICBwYWRkaW5nLWxlZnQ6IDVweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XG4gICAgYm9yZGVyLWxlZnQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XG59XG4udGFibGFSZXN1bWVuIHRke1xuICAgIHBhZGRpbmctbGVmdDogNXB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcbiAgICBib3JkZXItbGVmdDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbn1cbiJdfQ== */";

/***/ }),

/***/ 69897:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/campania-ofs-modal/campania-ofs-modal.component.scss?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = ".loading-container {\n  text-align: center;\n  padding: 24px 12px;\n}\n\n.campania-titulo {\n  font-weight: bold;\n  white-space: normal;\n}\n\n.resumen-divider {\n  margin-top: 12px;\n}\n\n.of-titulo {\n  font-weight: bold;\n  color: #3880ff;\n  color: var(--ion-color-primary, #3880ff);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNhbXBhbmlhLW9mcy1tb2RhbC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0Esa0JBQUE7QUFDSjs7QUFFQTtFQUNJLGlCQUFBO0VBQ0EsbUJBQUE7QUFDSjs7QUFFQTtFQUNJLGdCQUFBO0FBQ0o7O0FBRUE7RUFDSSxpQkFBQTtFQUNBLGNBQUE7RUFBQSx3Q0FBQTtBQUNKIiwiZmlsZSI6ImNhbXBhbmlhLW9mcy1tb2RhbC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5sb2FkaW5nLWNvbnRhaW5lciB7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIHBhZGRpbmc6IDI0cHggMTJweDtcbn1cblxuLmNhbXBhbmlhLXRpdHVsbyB7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgd2hpdGUtc3BhY2U6IG5vcm1hbDtcbn1cblxuLnJlc3VtZW4tZGl2aWRlciB7XG4gICAgbWFyZ2luLXRvcDogMTJweDtcbn1cblxuLm9mLXRpdHVsbyB7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgY29sb3I6IHZhcigtLWlvbi1jb2xvci1wcmltYXJ5LCAjMzg4MGZmKTtcbn1cbiJdfQ== */";

/***/ }),

/***/ 41436:
/*!*********************************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/procesar-picking-produccion/picking-lote/picking-lote.component.scss?ngResource ***!
  \*********************************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "/* Estilos generales para la tabla */\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  font-family: Arial, sans-serif;\n  font-size: 12px;\n}\ncaption {\n  font-size: 14px;\n  font-weight: bold;\n  background-color: #ddd;\n}\n/* Estilos para las celdas de encabezado */\nth {\n  background-color: #5c5c5e;\n  color: white;\n  text-align: left;\n  padding: 12px;\n  border: 1px solid #ddd;\n}\n/* Estilos para las celdas de datos */\ntd {\n  padding: 10px;\n  border: 1px solid #ddd;\n}\n/* Alternar colores de filas */\ntr:nth-child(even) {\n  background-color: #f2f2f2;\n}\n/* Resaltar fila al pasar el cursor */\ntr:hover {\n  background-color: #ddd;\n}\n/* Bordes redondeados para la tabla */\ntable {\n  border-radius: 8px;\n  overflow: hidden;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBpY2tpbmctbG90ZS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxvQ0FBQTtBQUNBO0VBQ0ksV0FBQTtFQUNBLHlCQUFBO0VBQ0EsOEJBQUE7RUFDQSxlQUFBO0FBQ0o7QUFDQTtFQUNJLGVBQUE7RUFDQSxpQkFBQTtFQUNBLHNCQUFBO0FBRUo7QUFDQSwwQ0FBQTtBQUNBO0VBQ0kseUJBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7QUFFSjtBQUNBLHFDQUFBO0FBQ0E7RUFDSSxhQUFBO0VBQ0Esc0JBQUE7QUFFSjtBQUNBLDhCQUFBO0FBQ0E7RUFDSSx5QkFBQTtBQUVKO0FBQ0EscUNBQUE7QUFDQTtFQUNJLHNCQUFBO0FBRUo7QUFDQSxxQ0FBQTtBQUNBO0VBQ0ksa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHVDQUFBO0FBRUoiLCJmaWxlIjoicGlja2luZy1sb3RlLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLyogRXN0aWxvcyBnZW5lcmFsZXMgcGFyYSBsYSB0YWJsYSAqL1xudGFibGUge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGJvcmRlci1jb2xsYXBzZTogY29sbGFwc2U7XG4gICAgZm9udC1mYW1pbHk6IEFyaWFsLCBzYW5zLXNlcmlmO1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbn1cbmNhcHRpb257XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG59XG5cbi8qIEVzdGlsb3MgcGFyYSBsYXMgY2VsZGFzIGRlIGVuY2FiZXphZG8gKi9cbnRoIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNWM1YzVlO1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xuICAgIHBhZGRpbmc6IDEycHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbn1cblxuLyogRXN0aWxvcyBwYXJhIGxhcyBjZWxkYXMgZGUgZGF0b3MgKi9cbnRkIHtcbiAgICBwYWRkaW5nOiAxMHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG59XG5cbi8qIEFsdGVybmFyIGNvbG9yZXMgZGUgZmlsYXMgKi9cbnRyOm50aC1jaGlsZChldmVuKSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJmMjtcbn1cblxuLyogUmVzYWx0YXIgZmlsYSBhbCBwYXNhciBlbCBjdXJzb3IgKi9cbnRyOmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xufVxuXG4vKiBCb3JkZXMgcmVkb25kZWFkb3MgcGFyYSBsYSB0YWJsYSAqL1xudGFibGUge1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIGJveC1zaGFkb3c6IDAgMCAxMHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cbiJdfQ== */";

/***/ }),

/***/ 79017:
/*!*******************************************************************!*\
  !*** ./src/app/pages/bodega/read-qr/read-qr.page.scss?ngResource ***!
  \*******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = ".ubicacion {\n  font-size: 10px;\n  color: #191980;\n}\n\n.error {\n  color: red;\n  font-size: 12px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlYWQtcXIucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7QUFDSjs7QUFDQTtFQUNJLFVBQUE7RUFDQSxlQUFBO0FBRUoiLCJmaWxlIjoicmVhZC1xci5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIudWJpY2FjaW9ue1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBjb2xvcjogcmdiKDI1LCAyNSwgMTI4KTtcbn1cbi5lcnJvcntcbiAgICBjb2xvcjogcmVkO1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbn0iXX0= */";

/***/ }),

/***/ 7825:
/*!************************************************************************************!*\
  !*** ./src/app/pages/configPages/config-vendor/config-vendor.page.scss?ngResource ***!
  \************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "p {\n  text-justify: distribute;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbmZpZy12ZW5kb3IucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksd0JBQUE7QUFDSiIsImZpbGUiOiJjb25maWctdmVuZG9yLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbInB7XG4gICAgdGV4dC1qdXN0aWZ5OiBkaXN0cmlidXRlO1xufSJdfQ== */";

/***/ }),

/***/ 41478:
/*!************************************************************************************!*\
  !*** ./src/app/pages/configPages/sync-catalogs/sync-catalogs.page.scss?ngResource ***!
  \************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzeW5jLWNhdGFsb2dzLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 20845:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/fichero/fichero.component.scss?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJmaWNoZXJvLmNvbXBvbmVudC5zY3NzIn0= */";

/***/ }),

/***/ 33383:
/*!***********************************************!*\
  !*** ./src/app/app.component.html?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-app>\n  <ion-header> <!--translucent=\"true\"-->\n    <ion-grid *ngIf=\"mostrarHeader\">\n      <ion-row *ngIf=\"esBddPruebas\">\n        <ion-col class=\"pruebas\">Ambiente Pruebas</ion-col>\n      </ion-row>\n      <ion-row>\n        <ion-col *ngIf=\"viewBackButton\" size=\"auto\" (click)=\"myGoBack()\">\n          <img src=\"../assets/img/vmf/atras.svg\">\n        </ion-col>\n        <ion-col [ngStyle]=\"{'padding-left': paddingTitle}\">\n          <span class=\"title\">{{appTitle}}</span>\n          <br><span class=\"subtitle\">{{appSubTitle}}</span>\n        </ion-col>\n        <ion-col  size=\"auto\">\n          <app-header></app-header>\n        </ion-col>\n      </ion-row>\n    </ion-grid>\n  </ion-header>\n  <ion-content>\n    <ion-router-outlet></ion-router-outlet>\n  </ion-content>\n</ion-app>\n";

/***/ }),

/***/ 91163:
/*!********************************************************************************!*\
  !*** ./src/app/components/busca-bodega/busca-bodega.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<app-search-combo [data]=\"bodegas\" (selectedItemChange)=\"onBodegaChange($event)\"\n[(selectedItem)]=\"bodega\"  [label]=\"label\"></app-search-combo>\n";

/***/ }),

/***/ 81537:
/*!******************************************************************************!*\
  !*** ./src/app/components/client-info/client-info.component.html?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n<div style=\"padding-left: 20px;\">\n  <table>\n    <tr>\n      <td class=\"title\">{{client.name}}</td>\n    </tr>\n    <tr>\n      <td class=\"title\">RUC: {{client.ruc}}</td>\n    </tr>\n    <tr>\n      <td class=\"subTitle\">{{client.comercialName}}</td>\n    </tr>\n    \n  </table>\n</div>\n<ion-item lines=\"none\" style=\"color: rgb(13, 137, 253)\"  *ngIf=\"!showDetailInfo\" (click)=\"showDetail()\">\n  <ion-label style=\"text-align: right;\">\n    Mostrar Mas\n  </ion-label>\n  <ion-icon name=\"chevron-down-outline\"></ion-icon>\n</ion-item>\n<ion-item lines=\"none\" style=\"color: rgb(13, 137, 253)\"  *ngIf=\"showDetailInfo\" (click)=\"showDetail()\">\n  <ion-label style=\"text-align: right;\">\n    Mostrar Menos\n  </ion-label>\n  <ion-icon name=\"chevron-up-outline\"></ion-icon>\n</ion-item>\n<div *ngIf=\"showDetailInfo\" style=\"padding-bottom: 20px;\">\n  <ion-list>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Fecha Cumpleaños:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.birthDate}}</td>\n        </tr>\n      </table>\n    </ion-item>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Email Promotick:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.emailPtk}}</td>\n        </tr>\n      </table>\n    </ion-item>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Cupo Mensual Plan Puntos:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.metaCompras?client.metaCompras/12:0}} USD</td>\n        </tr>\n      </table>\n    </ion-item>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Falta Para Cumplir Meta:</h4></td>\n        </tr>\n        <tr>\n          <td style=\"color: blueviolet;\">{{client.paraCumplirMeta}} USD</td>\n        </tr>\n      </table>\n    </ion-item>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Ventas Plan Puntos en el mes:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.ventas?client.ventas:0}} USD</td>\n        </tr>\n        <tr>\n          <td><h4>Posibles Puntos al cuplir meta Mes:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.puntos?client.puntos:0}} Ptos</td>\n        </tr>\n      </table>\n    </ion-item>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Teléfono:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.telefono}}</td>\n        </tr>\n      </table>\n    </ion-item>\n    <ion-item>\n      <table>\n        <tr>\n          <td><h4>Celular:</h4></td>\n        </tr>\n        <tr>\n          <td>{{client.celular}}</td>\n        </tr>\n      </table>\n    </ion-item>\n  </ion-list>\n  <ion-list>\n    <ion-list-header>\n      <ion-label>Dirección(es):</ion-label>\n    </ion-list-header>\n    <ion-item *ngFor=\"let dir of client.directions\">\n      <table>\n        <tr>\n          <td>{{dir.city}}</td>\n        </tr>\n        <tr>\n          <td class=\"subTitle\">\n            {{dir.direction}}\n          </td>\n        </tr>\n      </table>\n    </ion-item>\n  </ion-list>\n  <ion-list>\n    <ion-list-header>\n      <ion-label>Contacto(s):</ion-label>\n    </ion-list-header>\n    <ion-item *ngFor=\"let c of client.contacts\">\n      <table>\n        <tr>\n          <td>{{c.name}}</td>\n        </tr>\n        <tr>\n          <td class=\"subTitle\">\n            {{c.direction}}\n          </td>\n        </tr>\n        <tr>\n          <td class=\"subTitle\">\n            {{c.phone}} / {{c.cellular}}\n          </td>\n        </tr>\n        <tr>\n          <td class=\"subTitle\">\n            {{c.email}}\n          </td>\n        </tr>\n      </table>\n    </ion-item>\n  </ion-list>\n</div>\n\n\n\n\n\n\n";

/***/ }),

/***/ 2011:
/*!********************************************************************!*\
  !*** ./src/app/components/header/header.component.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div>\n    <table *ngIf=\"online\" align=\"right\"  class=\"online\">\n        <tr>\n            <td>\n                <ion-icon name=\"ellipse\"></ion-icon>\n            </td>\n            <td class=\"text\">Online</td>\n        </tr>\n    </table>\n    <table *ngIf=\"!online\"align=\"right\" class=\"offline\">\n        <tr>\n            <td>\n                <ion-icon name=\"ellipse\"></ion-icon>\n            </td>\n            <td class=\"text\">Offline</td>\n        </tr>\n    </table>\n</div>\n";

/***/ }),

/***/ 95622:
/*!**********************************************************************!*\
  !*** ./src/app/components/loading/loading.component.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- <ion-item text-center *ngIf=\"show\" lines=\"none\" style=\"color: rgb(13, 137, 253)\">\n  <ion-label>{{text}}</ion-label>\n  <ion-spinner  name=\"crescent\"></ion-spinner>\n</ion-item> -->\n<div *ngIf=\"show\" style=\"padding-top:30px\">\n  <table align=\"center\">\n    <tr>\n      <td><ion-spinner  name=\"crescent\"></ion-spinner></td>\n      <td style=\"padding-left: 15px;\">{{text}}</td>\n    </tr>\n  </table>\n</div>\n\n";

/***/ }),

/***/ 65301:
/*!**************************************************************************!*\
  !*** ./src/app/components/pago-item/pago-item.component.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div style=\"padding-left: 20px;\">\n  <span class=\"docEnfasis\">Num: {{doc.numDoc}}</span><br>\n  <span class=\"doc\"><b>Fecha:</b> {{doc.date}} Venc: {{doc.dueDate}}</span><br>\n  <span class=\"docEnfasis\">Total Factura: USD {{transform(doc.total.toFixed(2))}}</span>\n  <span *ngIf=\"doc.pagos\">\n    <div *ngFor=\"let pago of doc.pagos\" class=\"docEnfasis3\">\n      Pago: {{pago.Valor}} USD ({{pago.Fecha}})\n    </div>\n  </span>\n  <span *ngIf=\"doc.pagosBorrador\">\n    <div *ngFor=\"let pago of doc.pagosBorrador\" class=\"docEnfasis3\">\n      Pago <span style=\"color: red;\">Borrador</span>: {{pago.Valor}} USD ({{pago.Fecha}}) NumPago: {{pago.DocNum}}\n    </div>\n  </span>\n  <span *ngIf=\"doc.retenciones\">\n    <div *ngFor=\"let ret of doc.retenciones\" class=\"docEnfasis2\">\n      Valor Retencion: {{ret.Valor}} USD ({{ret.PorcentajeRet}}%)\n    </div>\n  </span>\n  <br><span class=\"docEnfasis4\" *ngIf=\"doc.porcentajePP>0\">Desc. Pronto Pago: {{doc.porcentajePP}} %</span>\n  <br><span class=\"saldo\">Saldo: USD {{transform(doc.toPayMasProntoPago.toFixed(2))}}</span><br>\n  <span class=\"doc\"><b>Comentario:</b> {{doc.comentarios}}</span>\n</div>\n";

/***/ }),

/***/ 88219:
/*!********************************************************************************!*\
  !*** ./src/app/components/product-info/product-info.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<app-search-combo [data]=\"this.products\"\n[(selectedItem)]=\"product\" \n(selectedItemChange)=\"selectProduct($event)\"\nlabel=\"Producto\" showSearchBar=\"true\"></app-search-combo>\n<div style=\"padding-left: 20px;\">\n  <table  *ngIf=\"product && !clearSelectedProduct\">\n    <tr>\n      <td class=\"title\">{{product.name}}</td>\n    </tr>\n    <tr>\n      <td class=\"subTitle\">Código: {{product.id}}</td>\n    </tr>\n    <tr>\n      <td *ngIf=\"this.cs.selectedClient\">\n        <table>\n          <tr>\n            <td class=\"subTitle\">Precio ({{product.priceListName}}): {{product.priceList}}</td>\n          </tr>\n          <tr>\n            <td class=\"subTitle\">Desc. Fin: {{this.porcentajeDescFin}}%</td>\n          </tr>\n          <tr *ngIf=\"product.price\">\n            <td class=\"subTitle\">Precio Unitario: USD {{product.price.toFixed(2)}}</td>\n          </tr>\n        </table>\n      </td>\n    </tr>\n    <tr>\n      <td *ngIf=\"this.product.prices && !this.cs.selectedClient\" class=\"tablaResumen\">\n        <table>\n          <thead>\n            <th>Lista Precio</th>\n            <th>Precio</th>\n          </thead>\n          <tbody>\n            <tr *ngFor=\"let lp of this.product.prices\">\n              <td>{{lp.priceList}}</td>\n              <td>{{lp.price}} USD</td>\n            </tr>\n          </tbody>\n        </table>\n      </td>\n    </tr>\n    <tr>\n      <td [class]=\"product.stock>0?'stockOk':'noStock'\">Stock: {{product.stock}}</td>\n    </tr>\n    <tr *ngIf=\"product.lotes && product.lotes.length>0\">\n      <td class=\"tablaResumen\">\n        <table>\n          <thead>\n            <th>Lote</th>\n            <th>Cant.</th>\n            <th>Bodega</th>\n            <th>Fecha Fab.</th>\n            <th>Fecha Ven.</th>\n          </thead>\n          <tbody>\n            <tr *ngFor=\"let item of product.lotes\">\n              <td>{{item.lote}}</td>\n              <td>{{item.cantidad}}</td>\n              <td>{{item.codBodega }}</td>\n              <td>{{item.fechaFabricacion}}</td>\n              <td>{{item.fechaVencimiento}}</td>\n            </tr>\n          </tbody>\n          \n        </table>\n      </td>\n    </tr>\n  </table>\n</div>\n";

/***/ }),

/***/ 59125:
/*!********************************************************************************!*\
  !*** ./src/app/components/progress-kpi/progress-kpi.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"contenedorPadre\">\n  <table width=\"100%\" height=\"20px\">\n    <tr>\n      <td width=\"100%\">\n        <table width=\"100%\">\n          <tr>\n            <td>\n              <table width=\"100%\">\n                <tr>\n                  <td>\n                    <div class=\"label\">{{label}}:</div>\n                    <div>\n                      <span class=\"valor\">{{valorStr}}</span><span class=\"meta\">/{{meta}}</span>\n                    </div>\n                  </td>\n                  <td class=\"porcentaje\" [ngStyle]=\"{'color': color}\">{{avanceStr}} %</td>\n                </tr>\n              </table>\n            </td>\n            \n          </tr>\n          <tr>\n            <td>\n              <div class=\"progressBar\" [ngStyle]=\"{'background-color': color2}\">\n                <table width=\"100%\" *ngIf=\"avance>0\">\n                  <tr>\n                    <td width=\"{{avance}}%\" align=\"right\" class=\"contenedor\" [ngStyle]=\"{'background-color': color}\"></td>\n                    <td></td>\n                  </tr>\n                </table>\n              </div>\n            </td>\n          </tr>\n        </table>\n      </td>\n    </tr>\n  </table>\n</div>\n\n\n";

/***/ }),

/***/ 60907:
/*!***************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-doc-origen/escoger-doc-origen.component.html?ngResource ***!
  \***************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n  <app-loading [show]=\"cargandoProveedores\" text=\"Cargando Proveedores ...\"></app-loading>\n  <app-search-combo [data]=\"proveedores\" (selectedItemChange)=\"onProveedorSelected($event)\" label=\"Proveedor\"></app-search-combo>\n  <app-loading [show]=\"cargandoDocumentosOrigen\" text=\"Cargando {{tipo}} ...\"></app-loading>\n  <div *ngIf=\"documentosOrigen && documentosOrigen.length>0\">\n    <ion-item-divider>{{tipo}}:</ion-item-divider>\n    <ion-accordion-group>\n      <ion-accordion *ngFor=\"let documento of documentosOrigen\" [value]=\"documento.DocNumOrigen\">\n          <ion-item slot=\"header\" color=\"light\" style=\"font-size: 14px;\">\n            <b>Num. Doc:</b>&nbsp;{{documento.DocNumOrigen}}&nbsp;&nbsp;<b>Fecha:</b>&nbsp;{{documento.Fecha}}\n          </ion-item>\n          <div slot=\"content\" class=\"tablaResumen\">\n            <table align=\"center\">\n              <thead>\n                <th>Codigo</th>\n                <th>Artículo</th>\n                <th>Pedido</th>\n                <th>Pendiente</th>\n              </thead>\n              <tbody>\n                <tr *ngFor=\"let linea of documento.Lineas\">\n                  <td>{{linea.CodArticulo}}</td>\n                  <td>{{linea.Articulo}}</td>\n                  <td>{{linea.CantidadPedido}}({{linea.UnidadMedida}})</td>\n                  <td align=\"right\">{{linea.CantidadPendiente}}({{linea.UnidadMedida}})</td>\n                </tr>\n              </tbody>\n            </table>\n            <ion-button size=\"small\" expand=\"block\" (click)=\"ingresarMercancia(documento)\">Ingresar Mercancia</ion-button>\n          </div>\n      </ion-accordion>\n    </ion-accordion-group>\n  </div>\n\n";

/***/ }),

/***/ 78670:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/campania-ofs-modal/campania-ofs-modal.component.html?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-toolbar>\n    <ion-title>Resumen de OFs - Campaña</ion-title>\n    <ion-buttons slot=\"end\">\n      <ion-button color=\"medium\" (click)=\"cerrar()\">Cerrar</ion-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class=\"ion-padding\">\n  <ion-item-divider color=\"primary\">\n    <ion-label>Campaña Seleccionada</ion-label>\n  </ion-item-divider>\n  <ion-item *ngIf=\"campania\">\n    <ion-label class=\"ion-text-wrap\">\n      <h3 class=\"campania-titulo\">{{campania.NOMBRE}}</h3>\n      <p>Cód. Artículo: {{campania.COD_ARTICULO}}</p>\n      <p>Desde: {{campania.FECHA_DESDE | date:'dd/MM/yyyy'}} - Hasta: {{campania.FECHA_HASTA | date:'dd/MM/yyyy'}}</p>\n    </ion-label>\n  </ion-item>\n\n  <div *ngIf=\"cargando\" class=\"loading-container\">\n    <ion-spinner name=\"crescent\"></ion-spinner>\n    <p>Cargando OFs de la campaña...</p>\n  </div>\n\n  <ng-container *ngIf=\"!cargando\">\n    <ion-item-divider color=\"secondary\" class=\"resumen-divider\">\n      <ion-label>OFs a Pesar ({{ofs.length}})</ion-label>\n    </ion-item-divider>\n\n    <ion-item *ngIf=\"ofs.length === 0\">\n      <ion-label class=\"ion-text-wrap\">No se encontraron OFs asociadas a esta campaña.</ion-label>\n    </ion-item>\n\n    <ion-list *ngIf=\"ofs.length > 0\">\n      <ion-item *ngFor=\"let ofItem of ofs\">\n        <ion-label class=\"ion-text-wrap\">\n          <h3 class=\"of-titulo\">OF: {{ofItem.NRO_OF}} &nbsp;|&nbsp; ST: {{ofItem.ID_ST}}</h3>\n          <p><b>Lote:</b> {{ofItem.LOTE}}</p>\n          <p><b>Estado OF:</b> {{ofItem.ESTADO_OF}} &nbsp;|&nbsp; <b>Pesaje:</b> {{ofItem.ESTADO_PESAJE}}</p>\n          <p><b>Inicio:</b> {{ofItem.FECHA_INICIO | date:'dd/MM/yyyy'}} - <b>Fin:</b> {{ofItem.FECHA_FINALIZACION | date:'dd/MM/yyyy'}}</p>\n          <p *ngIf=\"ofItem.FECHA_FABRICACION\"><b>Fabricación:</b> {{ofItem.FECHA_FABRICACION | date:'dd/MM/yyyy'}}</p>\n        </ion-label>\n      </ion-item>\n    </ion-list>\n  </ng-container>\n</ion-content>\n\n<ion-footer>\n  <ion-toolbar>\n    <ion-buttons slot=\"start\">\n      <ion-button color=\"medium\" fill=\"clear\" (click)=\"cerrar()\">Cerrar</ion-button>\n    </ion-buttons>\n    <ion-buttons slot=\"end\">\n      <ion-button color=\"primary\" fill=\"solid\" [disabled]=\"cargando || ofs.length === 0\" (click)=\"procesarPicking()\">\n        <ion-icon slot=\"start\" name=\"cart-outline\"></ion-icon>\n        Procesar Picking\n      </ion-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-footer>\n";

/***/ }),

/***/ 38930:
/*!*********************************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/procesar-picking-produccion/picking-lote/picking-lote.component.html?ngResource ***!
  \*********************************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\n  <ion-toolbar>\n    <ion-buttons slot=\"start\">\n      <ion-button color=\"medium\" (click)=\"cancel()\">Cancelar</ion-button>\n    </ion-buttons>\n    <ion-title>Picking</ion-title>\n    <ion-buttons slot=\"end\">\n      <ion-button (click)=\"confirm()\">Confirmar</ion-button>\n    </ion-buttons>\n  </ion-toolbar>\n</ion-header>\n<ion-content class=\"ion-padding\">\n  <ion-list>\n    <ion-item-group>\n      <ion-item-divider color=\"primary\">\n        <ion-label>\n          Solicitado\n        </ion-label>\n      </ion-item-divider>\n      <ion-item>\n        <ion-label>\n          <h4>{{current.Articulo}}</h4>  \n          <p *ngIf=\"current.Lote\" style=\"color: green;\">Lote: {{current.Lote}}</p>\n          <p class=\"resaltado\">Cant. Solicitada: {{current.Cantidad}} {{current.UnidadMedida}}</p>\n          <p class=\"resaltado\">Cant. Lote Reservada: {{current.CantidadReservada}} {{current.UnidadMedida}}</p>\n          <p class=\"resaltado\">Bodega Origen: {{current.BodegaOrigen}}</p>\n          <p *ngIf=\"current.Ubicaciones\" style=\"color: rgb(0, 81, 128);\">\n            Ubicaciones Disponibles:<br>\n            <span *ngFor=\"let u of current.Ubicaciones\">\n               <b>{{u.Ubicacion}}</b> ({{u.Cantidad}} {{current.UnidadMedida}}) <br>\n            </span>\n          </p>\n        </ion-label>\n      </ion-item>\n      <br>\n      <ion-item-divider color=\"success\">\n        <ion-label>\n          Registro de picking:\n        </ion-label>\n      </ion-item-divider>\n      <div style=\"text-align: center;\" *ngIf=\"!seleccionandoBulto\">\n        <ion-button (click)=\"seleccionarBulto()\">Seleccionar Bulto</ion-button>\n      </div>\n      <!-- Aquí se selecciona el bulto -->\n      <div *ngIf=\"seleccionandoBulto\">\n        <!-- El Lote -->\n        <app-read-qr label=\"Lote Seleccionado\" placeholder=\"Ej. JB-241114154036\" [(valor)]=\"current.loteSeleccionado\" tipo=\"lote\"></app-read-qr>\n        <!-- La ubicación y la cantidad del bulto -->\n        <div style=\"padding-top: 15px;\"></div>\n        <!--  -->\n        <app-search-combo></app-search-combo>\n        <app-read-qr\n          #rqr\n          labelBodega=\"Bodega Origen\"\n          label=\"Ubicación Origen\" \n          tipo=\"ubicacion\" \n          [(valor)]=\"current.ubicacionSeleccionada\" \n          placeholder=\"Ej. MAT1-P3-A-S7\"\n          (valorChange)=\"onUbicacionSeleccionadaChange($event)\"></app-read-qr>\n          <ion-item>\n            <ion-label position=\"stacked\">Cantidad a enviarse</ion-label>\n            <ion-input type=\"number\" placeholder=\"Ej. 75.6\" [(ngModel)]=\"current.cantidadUbicacion\"></ion-input>\n          </ion-item>\n          <div style=\"text-align: center;\">\n            <ion-button (click)=\"agregarBulto()\">Aceptar</ion-button>\n            <ion-button (click)=\"cancelarSeleccionBulto()\">Cancelar</ion-button>\n          </div>\n      </div>\n      <br>\n      <ion-item-divider color=\"success\">\n        <ion-label>\n          Información registrada\n        </ion-label>\n      </ion-item-divider>\n      <div style=\"padding-top: 10px;padding-bottom: 10px;\">\n        <app-search-combo\n        [data]=\"bodegas\"\n        [(selectedItem)]=\"bodegaDestino\"\n        (selectedItemChange)=\"onBodegaSelected($event)\" \n        selectedProperty=\"name\"\n        label=\"Bodega Destino Asignada\"></app-search-combo>\n      </div>\n      <table *ngIf=\"this.current.ubicacionesSeleccionadas && this.current.ubicacionesSeleccionadas.length>0\" align=\"center\">\n        <caption>Ubicaciones Seleccionadas</caption>\n        <thead>\n          <th>Lote</th>\n          <th>Ubicación</th>\n          <th colspan=\"2\">Cantidad</th>\n        </thead>\n        <tbody>\n          <tr *ngFor=\"let u of this.current.ubicacionesSeleccionadas\">\n            <td>{{u.lote}}</td>\n            <td>{{u.ubicacion}}</td>\n            <td>{{u.cantidad}} {{this.current.UnidadMedida}}</td>\n            <td>\n              <div>\n                <ion-icon name=\"trash\" style=\"color: red; zoom:2.0;\" (click)=\"deseaBorrar(u)\"></ion-icon>\n              </div>\n            </td>\n          </tr>\n          <tr>\n            <td colspan=\"4\" style=\"text-align: right;\"><b>Total a Enviarse: {{this.current.cantidadEnviada}} {{this.current.UnidadMedida}}</b></td>\n          </tr>\n        </tbody>\n      </table>\n    </ion-item-group>\n  </ion-list>\n</ion-content>\n";

/***/ }),

/***/ 81463:
/*!*******************************************************************!*\
  !*** ./src/app/pages/bodega/read-qr/read-qr.page.html?ngResource ***!
  \*******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<app-search-combo \n    *ngIf=\"tipo=='ubicacion' && requiereCambioBodega\"\n    [data]=\"bodegas\"\n    [(selectedItem)]=\"bodegaSeleccionada\"\n    (selectedItemChange)=\"onBodegaChange($event)\"\n    (onCancel)=\"onBodegaBorrada()\"\n    selectedProperty=\"name\"\n    label=\"Bodega\"></app-search-combo>\n<!--\n    Si la bodega no tiene ubicaciones no se muestra \n    ocultarUbicion solo se setea al seleccionar una bodega    \n-->\n<ion-item *ngIf=\"!ocultarUbicacion\">\n    <ion-label position=\"stacked\">\n        <ion-icon name=\"qr-code-outline\"></ion-icon>\n        {{label}}:\n    </ion-label>\n    <ion-input [(ngModel)]=\"valor\" (ionChange)=\"qrValChange($event)\" [placeholder]=\"placeholder\"></ion-input>\n    <ion-button slot=\"end\" *ngIf=\"valor\" (click)=\"clearQr()\">\n        <ion-icon name=\"trash-outline\"></ion-icon>\n    </ion-button>\n    <span style=\"padding-left: 15px;\" class=\"error\" *ngIf=\"errorUbicacion\">\n        * {{errorUbicacion}}\n    </span>\n </ion-item>\n";

/***/ }),

/***/ 27099:
/*!************************************************************************************!*\
  !*** ./src/app/pages/configPages/config-vendor/config-vendor.page.html?ngResource ***!
  \************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-item-group>\n  <ion-item-divider>\n    <ion-label>Configuraciones Usuario</ion-label>\n  </ion-item-divider>\n  <ion-item>\n    <ion-label>\n      <h3>Cambiar Usuario</h3>\n      <p>Para que otro usuario use el aplicativo</p>\n    </ion-label>\n  \n    <ion-button expand=\"block\" fill=\"clear\" (click)=\"confirmarCambioUsuario();\" [attr.disabled]=\"catalogsDeleting\">\n      <ion-spinner *ngIf=\"catalogsDeleting\" name=\"crescent\"></ion-spinner>\n      {{catalogsDeleting?'Procesando...':'Cambiar'}}\n    </ion-button>\n  </ion-item>\n</ion-item-group>\n";

/***/ }),

/***/ 41264:
/*!************************************************************************************!*\
  !*** ./src/app/pages/configPages/sync-catalogs/sync-catalogs.page.html?ngResource ***!
  \************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-item >\n    <ion-label>\n        <h5>Catálogo: {{catalog.name}}</h5>\n        <p>Fecha ultima sincronización:</p>\n        <p>{{catalog.date}}</p>\n    </ion-label>\n    <ion-button expand=\"block\" fill=\"clear\" \n        [attr.disabled]=\"sincronizando\"\n        (click)=\"syncCatalog(catalog.catalogName);\">\n        <ion-spinner *ngIf=\"sincronizando\" name=\"crescent\"></ion-spinner>\n        {{syncMsg}}\n    </ion-button>\n</ion-item>\n\n";

/***/ }),

/***/ 50899:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/fichero/fichero.component.html?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\n   \n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <b>Cod. Farmacia:&nbsp;</b>{{detalleUnidad.cod_farmacia}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <b>Ruc:&nbsp;</b>{{detalleUnidad.ruc}}\n</ion-item>\n<ion-item style=\"font-size: 14px;\">\n  <b>Ciudad:&nbsp;</b>{{detalleUnidad.ciudad}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <b>Lider Punto:&nbsp;</b>{{detalleUnidad.liderPunto}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='medico'\" style=\"font-size: 14px;\">\n  <b>Fecha Nacimiento:&nbsp;</b><span *ngIf=\"detalleUnidad.fecha_nacimiento\">{{detalleUnidad.fecha_nacimiento.substring(0,10)}}</span>\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='medico'\" style=\"font-size: 14px;\">\n  <b>Especialidad:&nbsp;</b>{{detalleUnidad.especialidad}}\n</ion-item>\n<ion-item style=\"font-size: 14px;\">\n  <b>Dirección:&nbsp;</b>{{detalleUnidad.direccion}}\n</ion-item>\n<ion-item style=\"font-size: 14px;\">\n  <b>Celular:&nbsp;</b>{{detalleUnidad.celular}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='medico'\" style=\"font-size: 14px;\">\n  <b>Teléfono Convencional:&nbsp;</b>{{detalleUnidad.telefono_consultorio}}\n</ion-item>\n<ion-item style=\"font-size: 14px;\">\n  <b>Email:&nbsp;</b>{{detalleUnidad.email}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='medico'\" style=\"font-size: 14px;\">\n  <b>Horario de Atención:&nbsp;</b>{{detalleUnidad.horario_atencion}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='medico'\" style=\"font-size: 14px;\">\n  <b>Cédula:&nbsp;</b>{{detalleUnidad.cedula}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <b>Num. Dependientes:&nbsp;</b>{{detalleUnidad.num_dependientes}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <b>Num. Visitas Por ciclo:&nbsp;</b>{{detalleUnidad.num_visitas_por_ciclo}}\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <ion-label><b>Recibe Nuestra Médica:</b></ion-label>\n  <ion-checkbox [checked]=\"detalleUnidad.recibe_muestra_medica\" [disabled]=\"true\"></ion-checkbox>\n</ion-item>\n<ion-item *ngIf=\"tipoUnidad=='farmacia'\" style=\"font-size: 14px;\">\n  <ion-label><b>Recibe Mat. Promo:</b></ion-label>\n  <ion-checkbox [checked]=\"detalleUnidad.recibe_material_promocional\" [disabled]=\"true\"></ion-checkbox>\n</ion-item>\n\n  ";

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(14431)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map