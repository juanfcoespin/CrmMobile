"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_home_home_module_ts"],{

/***/ 96610:
/*!***************************************************!*\
  !*** ./src/app/pages/home/home-routing.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HomePageRoutingModule": () => (/* binding */ HomePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _home_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.page */ 10678);




const routes = [
    {
        path: '',
        component: _home_page__WEBPACK_IMPORTED_MODULE_0__.HomePage
    }
];
let HomePageRoutingModule = class HomePageRoutingModule {
};
HomePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], HomePageRoutingModule);



/***/ }),

/***/ 57994:
/*!*******************************************!*\
  !*** ./src/app/pages/home/home.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HomePageModule": () => (/* binding */ HomePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _home_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home-routing.module */ 96610);
/* harmony import */ var _home_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.page */ 10678);
/* harmony import */ var src_app_components_progress_kpi_progress_kpi_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/progress-kpi/progress-kpi.component */ 82852);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);









let HomePageModule = class HomePageModule {
};
HomePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonicModule,
            _home_routing_module__WEBPACK_IMPORTED_MODULE_0__.HomePageRoutingModule
        ],
        declarations: [_home_page__WEBPACK_IMPORTED_MODULE_1__.HomePage, src_app_components_progress_kpi_progress_kpi_component__WEBPACK_IMPORTED_MODULE_2__.ProgressKpiComponent, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_3__.SearchComboComponent]
    })
], HomePageModule);



/***/ }),

/***/ 10678:
/*!*****************************************!*\
  !*** ./src/app/pages/home/home.page.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HomePage": () => (/* binding */ HomePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _home_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.page.html?ngResource */ 8380);
/* harmony import */ var _home_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.page.scss?ngResource */ 12260);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/tabServices */ 30884);
/* harmony import */ var src_app_services_reaccionServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/reaccionServices */ 78765);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/pedidoServices */ 30265);
/* harmony import */ var src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/services/loginServices */ 91581);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);















let HomePage = class HomePage extends _basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, route, actionSheetController, reaccionService, headerService, tabService, catalogService, notificationService, userService) {
        super(ac);
        this.route = route;
        this.actionSheetController = actionSheetController;
        this.reaccionService = reaccionService;
        this.headerService = headerService;
        this.tabService = tabService;
        this.catalogService = catalogService;
        this.notificationService = notificationService;
        this.userService = userService;
        this.rows = [];
        this.kpisVmf = [];
        this.data = [];
        this.inicializarModulos();
        if (this.userService && this.userService.currentUser)
            this.nombreUsuario = this.userService.currentUser.Nombre;
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'visitasPendientes') {
                this.porVisitar = null;
                this.porVisitar = this.catalogService.getCatalogByName('visitasPendientes');
            }
        });
        this.setKpis();
        this.actualizarCatalogosDespuesSincronizarCache();
    }
    ngOnInit() {
        this.porVisitar = this.catalogService.getCatalogByName('visitasPendientes'); //para cargar la info del ciclo actual
        this.setTestData();
        console.log(this.userService.currentUser);
    }
    //Funciones y algoritmos de pruebas de desarrollo de software
    test() {
        console.log('test');
        this.testItem = null;
    }
    test2() {
        console.log('test2');
        this.testItem = { id: 2, "name": 'Item2' };
    }
    setTestData() {
        this.data.push({ id: 1, "name": 'Alcazar' });
        this.data.push({ id: 2, "name": 'Item2' });
        this.data.push({ id: 3, "name": 'Almendro' });
    }
    actualizarCatalogosDespuesSincronizarCache() {
        this.notificationService.onItemCacheSavedOnBdd().subscribe(cacheName => {
            if (cacheName == 'visitas') {
                this.catalogService.sincronizarTodos(['infoVisitador', 'visitasPendientes', 'inventario']);
            }
            if (cacheName == 'pedidos')
                this.catalogService.sincronizarTodos(['infoVisitador', 'pedidosPorRepresentante']);
        });
    }
    setKpis() {
        if (src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_9__.LoginServices.mostrarDashboardsVmf) {
            this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
                if (catalogName == 'infoVisitador')
                    this.setKpisVmf();
            });
            this.setKpisVmf();
        }
    }
    setKpisVmf() {
        const infoVisitador = this.catalogService.getCatalogByName('infoVisitador');
        if (infoVisitador && infoVisitador.kpis) {
            this.kpisVmf = infoVisitador.kpis;
        }
    }
    inicializarModulos() {
        let verVentas = false;
        let verBodega = false;
        let verFarmacoVigilancia = false;
        let verControlCalidad = false;
        let verVisitadores = false;
        src_app_services_userServices__WEBPACK_IMPORTED_MODULE_6__.UserServices.logMe.appName = 'Jb - Mobile';
        if (this.userService.esUsuarioPublicoFarmacoVigilancia()) {
            verFarmacoVigilancia = true;
        }
        else {
            verVentas = this.userService.currentUser.ModulosAcceso.Ventas;
            verFarmacoVigilancia = this.userService.currentUser.ModulosAcceso.FarmacoVigilancia;
            verBodega = this.userService.currentUser.ModulosAcceso.Bodega;
            verControlCalidad = this.userService.currentUser.ModulosAcceso.ControlCalidad;
            verVisitadores = this.userService.currentUser.ModulosAcceso.VisitadoresMedicosFarmacias;
        }
        this.setModuloAutorizado(verVentas, verFarmacoVigilancia, verBodega, verVisitadores);
        this.menu = [
            { name: 'Cliente', description: 'Menu de clientes', icon: 'person-circle-outline', visible: verVentas },
            { name: 'Cartera Total', description: 'Revisión general de cartera', icon: 'search', visible: verVentas },
            { name: 'Productos', description: 'Información general y catálogo de productos', icon: 'albums-outline', visible: verVentas },
            { name: 'Pedidos Enviados', description: 'Pedidos Enviados a planta central', icon: 'cloud-upload-outline', visible: verVentas },
            { name: 'Notificación Reacciones', description: 'Notificación de reacciones en los clientes de algún medicamento', icon: 'megaphone-outline', visible: verFarmacoVigilancia },
            { name: 'Entrada Mercancias', description: 'Registro de entradas de mercancías basadas en órdenes y facturas de reserva de compra', icon: 'enter-outline', visible: verBodega },
            { name: 'Imprimir QR Artículo', description: 'Impresión de QR asociados a articulos ', icon: 'qr-code-outline', visible: verBodega },
            { name: 'Mover Articulos', description: 'Mover Artículos dentro de la bodega o hacer muestreos de control de calidad', icon: 'move-outline', visible: verBodega || verControlCalidad },
            { name: 'Picking Producción', description: 'Picking de Materia Prima y material de empaque para producción', icon: 'cart', visible: verBodega },
            { name: 'Sacar Lotes de Pesaje', description: 'Se retornan las materias primas de pesaje a bodega de MP', icon: 'log-out', visible: verBodega },
            { name: 'Visitas', description: 'Registro de visita a médicos o farmacias', src: '../../../assets/img/vmf/visitas.svg', visible: verVisitadores },
            { name: 'Pedidos', description: 'Solicitud de pedidos', src: '../../../assets/img/vmf/pedidos.svg', visible: verVisitadores },
            { name: 'Ficheros', description: 'Información de médicos y farmacias', src: '../../../assets/img/vmf/fichero.svg', visible: verVisitadores },
            { name: 'Reporteria', description: 'Kpis y reporteria VMF', src: '../../../assets/img/vmf/reporteria.svg', visible: verVisitadores },
            { name: 'Reportes VET', description: 'Reporteria Veterinaria', icon: 'podium', visible: verVentas },
        ];
        this.menuToShow = this.menu.filter(p => p.visible);
        const menuRows = parseInt((this.menuToShow.length / 2).toFixed(0));
        for (let i = 0; i < menuRows; i++) {
            this.rows.push(i);
        }
    }
    setModuloAutorizado(verVentas, verFarmacoVigilancia, verBodega, verVisitadores) {
        var modulo = '';
        if (verVentas && !verFarmacoVigilancia && !verBodega) {
            modulo = 'Toma de Pedidos Ventas';
        }
        if (!verVentas && verFarmacoVigilancia && !verBodega) {
            modulo = 'Fármaco Vigilancia';
        }
        if (!verVentas && !verFarmacoVigilancia && verBodega) {
            modulo = 'QR Bodega';
        }
        if (verVisitadores) {
            modulo = 'Visita Medicos y Farmacias';
        }
        this.userService.setModuloAutorizado(modulo);
    }
    goToPage(menuItemName) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            let path = '';
            switch (menuItemName) {
                case 'Cliente':
                    this.tabService.marcAsTouched('Cliente');
                    path = 'tabs/client';
                    break;
                case 'Cartera Total':
                    path = 'tabs/carteraTotal';
                    break;
                case 'Productos':
                    path = 'tabs/product';
                    break;
                case 'Pedidos Enviados':
                    path = 'tabs/order_report';
                    break;
                case 'Notificación Reacciones':
                    this.reaccionService.clearReaccion();
                    path = 'tabs/reacciones';
                    break;
                case 'Entrada Mercancias':
                    path = 'tabs/tipoEm';
                    break;
                case 'Imprimir QR Artículo':
                    path = 'tabs/tipoEmImp';
                    break;
                case 'Mover Articulos':
                    path = 'tabs/moverArticulos';
                    break;
                case 'Picking Producción':
                    path = 'tabs/pickingProduccion';
                    break;
                case 'Sacar Lotes de Pesaje':
                    path = 'tabs/sacarDePesaje';
                    break;
                case 'Visitas':
                    path = 'tabs/registrarVisita';
                    break;
                case 'Pedidos':
                    path = '';
                    yield this.showMenuPedidos();
                    break;
                case 'Reporteria':
                    path = 'tabs/vmfReportes';
                    break;
                case 'Reportes VET':
                    yield this.showMenuReportesVet();
                    break;
                case 'Ficheros':
                    path = 'tabs/ficheros';
                    break;
            }
            if (path != '')
                this.route.navigateByUrl(path);
        });
    }
    showMenuPedidos() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            let menus = [{
                    text: 'Registrar Pedido',
                    handler: () => {
                        src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.nuevoPedido = true;
                        this.route.navigateByUrl('tabs/pedido');
                    }
                },
                {
                    text: 'Registrar Facturas de pedido',
                    handler: () => {
                        this.route.navigateByUrl('tabs/registroFactura');
                    }
                }];
            let actionSheet = yield this.actionSheetController.create({
                header: 'Menu  Visita',
                cssClass: 'my-custom-class',
                buttons: menus,
            });
            yield actionSheet.present();
        });
    }
    showMenuReportesVet() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            let menus = [{
                    text: 'Reporte pagos en efectivo del último mes',
                    handler: () => {
                        this.route.navigateByUrl('tabs/rptPagosEfectivo');
                    }
                },
            ];
            let actionSheet = yield this.actionSheetController.create({
                header: 'Menu  Visita',
                cssClass: 'my-custom-class',
                buttons: menus,
            });
            yield actionSheet.present();
        });
    }
};
HomePage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.AlertController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_13__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.ActionSheetController },
    { type: src_app_services_reaccionServices__WEBPACK_IMPORTED_MODULE_5__.ReaccionServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_3__.HeaderServices },
    { type: src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_4__.TabServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_7__.CatalogServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_10__.NotificationServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_6__.UserServices }
];
HomePage = (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_14__.Component)({
        selector: 'app-home',
        template: _home_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_home_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], HomePage);



/***/ }),

/***/ 12260:
/*!******************************************************!*\
  !*** ./src/app/pages/home/home.page.scss?ngResource ***!
  \******************************************************/
/***/ ((module) => {

module.exports = "h1 {\n  text-align: center;\n  padding-bottom: 30px;\n}\n\n.bienvenido {\n  font-size: 18px;\n  color: #02093c;\n  padding-left: 30px;\n  padding-bottom: 10px;\n  padding-top: 5px;\n}\n\n.ciclo {\n  font-size: 14px;\n}\n\n.kpiContainer {\n  background-color: #131c41;\n  padding-top: 5px;\n  padding-bottom: 10px;\n  border-top-left-radius: 0;\n  /* Sin redondeo en la esquina superior izquierda */\n  border-top-right-radius: 0;\n  /* Sin redondeo en la esquina superior derecha */\n  border-bottom-left-radius: 30px;\n  /* Radio de esquina inferior izquierda */\n  border-bottom-right-radius: 30px;\n  /* Radio de esquina inferior derecha */\n}\n\n.center-horizontal {\n  display: flex;\n  justify-content: center;\n}\n\nion-grid {\n  padding: 0px;\n}\n\nion-col {\n  padding: 10px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\nion-col > div {\n  background-color: #e5eefa;\n  border-radius: 15px;\n  padding: 10px;\n  width: 150px;\n  height: 130px;\n}\n\nion-col > div > ion-icon {\n  height: 50px;\n  width: 50px;\n  color: #1b7ffcff;\n  text-align: center;\n}\n\n.titulo {\n  color: #1b7ffcff;\n  font-weight: bold;\n}\n\n.descripcion {\n  color: #000;\n  font-size: 11px;\n  text-wrap: wrap;\n}\n\n.container {\n  display: flex;\n  align-items: center;\n  /* Centrar verticalmente */\n  justify-content: center;\n  /* Centrar horizontalmente */\n  height: 90%;\n  /* Altura total de la ventana */\n}\n\n.content {\n  text-align: center;\n  padding-right: 20px;\n  border-radius: 5px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImhvbWUucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksa0JBQUE7RUFDQSxvQkFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtFQUNBLG9CQUFBO0VBQ0EsZ0JBQUE7QUFFSjs7QUFBQTtFQUNFLGVBQUE7QUFHRjs7QUFEQTtFQUNFLHlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxvQkFBQTtFQUNBLHlCQUFBO0VBQTJCLGtEQUFBO0VBQzNCLDBCQUFBO0VBQTRCLGdEQUFBO0VBQzVCLCtCQUFBO0VBQWlDLHdDQUFBO0VBQ2pDLGdDQUFBO0VBQWtDLHNDQUFBO0FBUXBDOztBQU5BO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0FBU0Y7O0FBUEE7RUFDRSxZQUFBO0FBVUY7O0FBUkE7RUFDRSxhQUFBO0VBQ0EsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7QUFXRjs7QUFUQTtFQUNFLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7QUFZRjs7QUFWQTtFQUNFLFlBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQWFGOztBQVhBO0VBQ0UsZ0JBQUE7RUFDQSxpQkFBQTtBQWNGOztBQVpBO0VBQ0UsV0FBQTtFQUNBLGVBQUE7RUFDQSxlQUFBO0FBZUY7O0FBYkE7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFBcUIsMEJBQUE7RUFDckIsdUJBQUE7RUFBeUIsNEJBQUE7RUFDekIsV0FBQTtFQUFhLCtCQUFBO0FBbUJmOztBQWpCQTtFQUNFLGtCQUFBO0VBQ0EsbUJBQUE7RUFFQSxrQkFBQTtBQW1CRiIsImZpbGUiOiJob21lLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImgxe1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDMwcHg7XHJcbn1cclxuLmJpZW52ZW5pZG97XHJcbiAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgICBjb2xvcjogIzAyMDkzYztcclxuICAgIHBhZGRpbmctbGVmdDogMzBweDtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xyXG4gICAgcGFkZGluZy10b3A6IDVweDtcclxufVxyXG4uY2ljbG97XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG59XHJcbi5rcGlDb250YWluZXJ7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzEzMWM0MTtcclxuICBwYWRkaW5nLXRvcDogNXB4O1xyXG4gIHBhZGRpbmctYm90dG9tOiAxMHB4O1xyXG4gIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6IDA7IC8qIFNpbiByZWRvbmRlbyBlbiBsYSBlc3F1aW5hIHN1cGVyaW9yIGl6cXVpZXJkYSAqL1xyXG4gIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiAwOyAvKiBTaW4gcmVkb25kZW8gZW4gbGEgZXNxdWluYSBzdXBlcmlvciBkZXJlY2hhICovXHJcbiAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogMzBweDsgLyogUmFkaW8gZGUgZXNxdWluYSBpbmZlcmlvciBpenF1aWVyZGEgKi9cclxuICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMzBweDsgLyogUmFkaW8gZGUgZXNxdWluYSBpbmZlcmlvciBkZXJlY2hhICovXHJcbn1cclxuLmNlbnRlci1ob3Jpem9udGFsIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG59XHJcbmlvbi1ncmlke1xyXG4gIHBhZGRpbmc6IDBweDtcclxufVxyXG5pb24tY29sIHtcclxuICBwYWRkaW5nOiAxMHB4O1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjs7XHJcbn1cclxuaW9uLWNvbCA+IGRpdntcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTVlZWZhO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE1cHg7XHJcbiAgcGFkZGluZzogMTBweDtcclxuICB3aWR0aDogMTUwcHg7XHJcbiAgaGVpZ2h0OiAxMzBweDtcclxufVxyXG5pb24tY29sID4gZGl2ID4gaW9uLWljb24ge1xyXG4gIGhlaWdodDogNTBweDtcclxuICB3aWR0aDogNTBweDtcclxuICBjb2xvcjogIzFiN2ZmY2ZmO1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG4udGl0dWxve1xyXG4gIGNvbG9yOiAjMWI3ZmZjZmY7XHJcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmRlc2NyaXBjaW9ue1xyXG4gIGNvbG9yOiAjMDAwO1xyXG4gIGZvbnQtc2l6ZTogMTFweDtcclxuICB0ZXh0LXdyYXA6IHdyYXA7XHJcbn1cclxuLmNvbnRhaW5lciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyOyAvKiBDZW50cmFyIHZlcnRpY2FsbWVudGUgKi9cclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgLyogQ2VudHJhciBob3Jpem9udGFsbWVudGUgKi9cclxuICBoZWlnaHQ6IDkwJTsgLyogQWx0dXJhIHRvdGFsIGRlIGxhIHZlbnRhbmEgKi9cclxufVxyXG4uY29udGVudCB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIHBhZGRpbmctcmlnaHQ6IDIwcHg7XHJcbiAgLy9iYWNrZ3JvdW5kLWNvbG9yOiAjZjBmMGYwO1xyXG4gIGJvcmRlci1yYWRpdXM6IDVweDtcclxufVxyXG5cclxuXHJcbiJdfQ== */";

/***/ }),

/***/ 8380:
/*!******************************************************!*\
  !*** ./src/app/pages/home/home.page.html?ngResource ***!
  \******************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <div class=\"bienvenido\" *ngIf=\"nombreUsuario\">\r\n    Hola, <span style=\"font-weight: 800;\">{{nombreUsuario}}</span> \r\n    <br><span class=\"ciclo\" *ngIf=\"porVisitar && porVisitar.cicloActual\"><b>{{porVisitar.cicloActual.name}}</b> ({{porVisitar.cicloActual.fechaInicio}}  -  {{porVisitar.cicloActual.fechaFin}})</span>\r\n  </div>\r\n  <!--app-search-combo [data]=\"data\"\r\n      [(selectedItem)]=\"testItem\"\r\n       label=\"Test\"></app-search-combo>\r\n  <div style=\"padding-top: 5px; text-align: center;\">\r\n    <ion-button class=\"boton\" (click)=\"test();\">\r\n      Test\r\n    </ion-button>\r\n    <ion-button class=\"boton\" (click)=\"test2();\">\r\n      Test2\r\n    </ion-button>\r\n  </div-->\r\n  <div *ngIf=\"userService.currentUser && userService.currentUser.ModulosAcceso && userService.currentUser.ModulosAcceso.VisitadoresMedicosFarmacias\">\r\n    <div class=\"kpiContainer\" *ngIf=\"kpisVmf.length>0\">\r\n      <app-progress-kpi *ngFor=\"let kpi of kpisVmf\" [meta]=\"kpi.meta\" [valor]=\"kpi.valor\" [label]=\"kpi.nombre\"></app-progress-kpi>\r\n    </div>\r\n    <div class=\"center-horizontal\">\r\n      <ion-grid [fixed]=\"true\">\r\n        <ion-row *ngFor=\"let i of rows\">\r\n          <ion-col *ngIf=\"2*i<menuToShow.length\">\r\n            <div (click)=\"goToPage(menuToShow[2*i].name)\">\r\n              <ion-icon *ngIf=\"menuToShow[2*i].src\" src=\"{{menuToShow[2*i].src}}\"></ion-icon>\r\n              <ion-icon *ngIf=\"menuToShow[2*i].icon\" name=\"{{menuToShow[2*i].icon}}\"></ion-icon>\r\n              <br><span class=\"titulo\">{{menuToShow[2*i].name}}</span>\r\n              <br><span class=\"descripcion\">{{menuToShow[2*i].description}}</span>\r\n            </div>\r\n          </ion-col>\r\n          <ion-col *ngIf=\"(2*i+1)<menuToShow.length\">\r\n            <div (click)=\"goToPage(menuToShow[2*i+1].name)\">\r\n              <ion-icon *ngIf=\"menuToShow[2*i+1].src\" src=\"{{menuToShow[2*i+1].src}}\"></ion-icon>\r\n              <ion-icon *ngIf=\"menuToShow[2*i+1].icon\" name=\"{{menuToShow[2*i+1].icon}}\"></ion-icon>\r\n              <br><span class=\"titulo\">{{menuToShow[2*i+1].name}}</span>\r\n              <br><span class=\"descripcion\">{{menuToShow[2*i+1].description}}</span>\r\n            </div>\r\n          </ion-col>\r\n        </ion-row>\r\n      </ion-grid>\r\n    </div>\r\n  </div>\r\n <div class=\"container\" *ngIf=\"userService.currentUser && userService.currentUser.ModulosAcceso && !userService.currentUser.ModulosAcceso.VisitadoresMedicosFarmacias\">\r\n  <div class=\"content\">\r\n    <div *ngFor=\"let item of menuToShow; let i = index\">\r\n      <ion-item *ngIf=\"item.visible\" (click)=\"goToPage(item.name)\">\r\n        <ion-avatar slot=\"start\">\r\n          <ion-icon style=\"zoom:2.0; color:rgb(5, 26, 83)\" name=\"{{item.icon}}\"></ion-icon>\r\n        </ion-avatar>\r\n        <ion-label>\r\n          <h3>{{item.name}}</h3>\r\n          <p class=\"ion-text-wrap\">{{item.description}}</p>\r\n        </ion-label>\r\n      </ion-item>\r\n     </div>\r\n  </div>\r\n </div>\r\n </ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_home_home_module_ts.js.map