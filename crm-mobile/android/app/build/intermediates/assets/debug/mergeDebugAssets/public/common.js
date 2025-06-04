"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["common"],{

/***/ 55966:
/*!*********************************************************************************!*\
  !*** ./src/app/components/server-notification/server-notification.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "eMessageType": () => (/* binding */ eMessageType),
/* harmony export */   "ServerNotificationComponent": () => (/* binding */ ServerNotificationComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _server_notification_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./server-notification.component.html?ngResource */ 13640);
/* harmony import */ var _server_notification_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./server-notification.component.scss?ngResource */ 2922);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_signalrServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/signalrServices */ 28671);





var eMessageType;
(function (eMessageType) {
    eMessageType[eMessageType["Info"] = 0] = "Info";
    eMessageType[eMessageType["Success"] = 1] = "Success";
    eMessageType[eMessageType["Warning"] = 2] = "Warning";
    eMessageType[eMessageType["Error"] = 3] = "Error";
})(eMessageType || (eMessageType = {}));
let ServerNotificationComponent = class ServerNotificationComponent {
    constructor(signalRService) {
        this.signalRService = signalRService;
        this.mostrarDetalle = false;
        this.serverMessages = [];
        this.onClientIdSetted = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.onClear = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.signalRService.listenForMessages(me => {
            this.serverMessages.push(me);
            if (me.tipo && me.tipo && me.tipo == eMessageType.Error)
                console.log(me);
            this.moverScrollAlFinal();
        });
    }
    set clear(me) {
        if (me) {
            this.encerar();
        }
    }
    closeModal() {
        this.mostrarDetalle = false;
    }
    verDetalle() {
        this.mostrarDetalle = true;
    }
    encerar() {
        this.serverMessages = [];
        this.onClear.emit();
    }
    moverScrollAlFinal() {
        if (this.tbodyElement) {
            const tbody = this.tbodyElement.nativeElement;
            setTimeout(() => {
                tbody.scrollTo({ top: tbody.scrollHeight, behavior: 'smooth' });
            }, 100);
        }
    }
    ngOnInit() {
        //let clientId=StringUtils.getUnicKey();
        this.signalRService.startConnection();
        this.onClientIdSetted.emit(this.signalRService.clientId);
    }
    getRowClass(tipo) {
        var eTipo = tipo;
        switch (eTipo) {
            case eMessageType.Success:
                return 'green-row';
            case eMessageType.Error:
                return 'red-row';
            case eMessageType.Warning:
                return 'yellow-row';
            default:
                return '';
        }
    }
};
ServerNotificationComponent.ctorParameters = () => [
    { type: src_app_services_signalrServices__WEBPACK_IMPORTED_MODULE_2__.SignalRService }
];
ServerNotificationComponent.propDecorators = {
    tbodyElement: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.ViewChild, args: ['tbodyElement',] }],
    clear: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    onClientIdSetted: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }],
    onClear: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }]
};
ServerNotificationComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-server-notification',
        template: _server_notification_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        providers: [src_app_services_signalrServices__WEBPACK_IMPORTED_MODULE_2__.SignalRService] //porque quiero que se instancie una vez por cada instancia del componente
        ,
        styles: [_server_notification_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ServerNotificationComponent);



/***/ }),

/***/ 22931:
/*!**********************************!*\
  !*** ./src/app/msg/baseTxObj.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BaseTxObj": () => (/* binding */ BaseTxObj)
/* harmony export */ });
/* harmony import */ var _utils_stringUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/stringUtils */ 93277);

class BaseTxObj {
    setUniqueKey() {
        // Math.random should be unique because of its seeding algorithm.
        // Convert it to base 36 (numbers + letters), and grab the first 9 characters
        // after the decimal.
        this.key = _utils_stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.getUnicKey();
    }
    ;
}


/***/ }),

/***/ 48763:
/*!*********************************!*\
  !*** ./src/app/msg/orderMsg.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Order": () => (/* binding */ Order),
/* harmony export */   "OrderItem": () => (/* binding */ OrderItem),
/* harmony export */   "eOrderItemAction": () => (/* binding */ eOrderItemAction),
/* harmony export */   "eCacheOrderType": () => (/* binding */ eCacheOrderType)
/* harmony export */ });
/* harmony import */ var _baseTxObj__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./baseTxObj */ 22931);

class Order extends _baseTxObj__WEBPACK_IMPORTED_MODULE_0__.BaseTxObj {
    constructor() {
        super();
        this.toSync = false; // used on notification tab for send to bdd
        this.Lines = [];
        this.total = 0;
        this.totalWithOutStock = 0;
        this.totalWithStock = 0;
        this.synchronized = false;
    }
}
class OrderItem {
    constructor() { }
}
var eOrderItemAction;
(function (eOrderItemAction) {
    eOrderItemAction[eOrderItemAction["Add"] = 0] = "Add";
    eOrderItemAction[eOrderItemAction["Edit"] = 1] = "Edit";
    eOrderItemAction[eOrderItemAction["Delete"] = 2] = "Delete";
    eOrderItemAction[eOrderItemAction["None"] = 3] = "None";
})(eOrderItemAction || (eOrderItemAction = {}));
var eCacheOrderType;
(function (eCacheOrderType) {
    eCacheOrderType[eCacheOrderType["Edit"] = 0] = "Edit";
    eCacheOrderType[eCacheOrderType["View"] = 1] = "View";
})(eCacheOrderType || (eCacheOrderType = {}));


/***/ }),

/***/ 34920:
/*!*********************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra-routing.module.ts ***!
  \*********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EMFacturaReservaCompraPageRoutingModule": () => (/* binding */ EMFacturaReservaCompraPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _em_factura_reserva_compra_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./em-factura-reserva-compra.page */ 57470);




const routes = [
    {
        path: '',
        component: _em_factura_reserva_compra_page__WEBPACK_IMPORTED_MODULE_0__.EMFacturaReservaCompraPage
    }
];
let EMFacturaReservaCompraPageRoutingModule = class EMFacturaReservaCompraPageRoutingModule {
};
EMFacturaReservaCompraPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], EMFacturaReservaCompraPageRoutingModule);



/***/ }),

/***/ 57470:
/*!***********************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra.page.ts ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EMFacturaReservaCompraPage": () => (/* binding */ EMFacturaReservaCompraPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _em_factura_reserva_compra_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./em-factura-reserva-compra.page.html?ngResource */ 53195);
/* harmony import */ var _em_factura_reserva_compra_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./em-factura-reserva-compra.page.scss?ngResource */ 23872);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);




let EMFacturaReservaCompraPage = class EMFacturaReservaCompraPage {
    constructor() { }
    ngOnInit() { }
};
EMFacturaReservaCompraPage.ctorParameters = () => [];
EMFacturaReservaCompraPage = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-em-factura-reserva-compra',
        template: _em_factura_reserva_compra_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_em_factura_reserva_compra_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], EMFacturaReservaCompraPage);



/***/ }),

/***/ 50103:
/*!*******************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra-routing.module.ts ***!
  \*******************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EntradaMercanciaCompraPageRoutingModule": () => (/* binding */ EntradaMercanciaCompraPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _entrada_mercancia_compra_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./entrada-mercancia-compra.page */ 12788);




const routes = [
    {
        path: '',
        component: _entrada_mercancia_compra_page__WEBPACK_IMPORTED_MODULE_0__.EntradaMercanciaCompraPage
    }
];
let EntradaMercanciaCompraPageRoutingModule = class EntradaMercanciaCompraPageRoutingModule {
};
EntradaMercanciaCompraPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], EntradaMercanciaCompraPageRoutingModule);



/***/ }),

/***/ 12788:
/*!*********************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra.page.ts ***!
  \*********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EntradaMercanciaCompraPage": () => (/* binding */ EntradaMercanciaCompraPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _entrada_mercancia_compra_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./entrada-mercancia-compra.page.html?ngResource */ 11497);
/* harmony import */ var _entrada_mercancia_compra_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./entrada-mercancia-compra.page.scss?ngResource */ 7722);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);




let EntradaMercanciaCompraPage = class EntradaMercanciaCompraPage {
    constructor() { }
    ngOnInit() { }
};
EntradaMercanciaCompraPage.ctorParameters = () => [];
EntradaMercanciaCompraPage = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-entrada-mercancia-compra',
        template: _entrada_mercancia_compra_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_entrada_mercancia_compra_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], EntradaMercanciaCompraPage);



/***/ }),

/***/ 20322:
/*!*************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em-routing.module.ts ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EscogerTipoEMPageRoutingModule": () => (/* binding */ EscogerTipoEMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _escoger_tipo_em_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./escoger-tipo-em.page */ 80435);




const routes = [
    {
        path: '',
        component: _escoger_tipo_em_page__WEBPACK_IMPORTED_MODULE_0__.EscogerTipoEMPage
    }
];
let EscogerTipoEMPageRoutingModule = class EscogerTipoEMPageRoutingModule {
};
EscogerTipoEMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], EscogerTipoEMPageRoutingModule);



/***/ }),

/***/ 80435:
/*!***************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em.page.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EscogerTipoEMPage": () => (/* binding */ EscogerTipoEMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _escoger_tipo_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./escoger-tipo-em.page.html?ngResource */ 93929);
/* harmony import */ var _escoger_tipo_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./escoger-tipo-em.page.scss?ngResource */ 92901);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 52816);





let EscogerTipoEMPage = class EscogerTipoEMPage {
    constructor(route) {
        this.route = route;
    }
    ngOnInit() {
    }
    ir() {
        let path = null;
        switch (this.tipoEm) {
            case 'pedidoCompra':
                path = 'tabs/emCompra';
                break;
            case 'facturaReservaCompra':
                path = 'tabs/emFRCompra';
                break;
        }
        if (path)
            this.route.navigateByUrl(path);
    }
};
EscogerTipoEMPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router }
];
EscogerTipoEMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-escoger-tipo-em',
        template: _escoger_tipo_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_escoger_tipo_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], EscogerTipoEMPage);



/***/ }),

/***/ 86965:
/*!**************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo-routing.module.ts ***!
  \**************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ListadoEmPorArticuloPageRoutingModule": () => (/* binding */ ListadoEmPorArticuloPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _listado_em_por_articulo_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./listado-em-por-articulo.page */ 35451);




const routes = [
    {
        path: '',
        component: _listado_em_por_articulo_page__WEBPACK_IMPORTED_MODULE_0__.ListadoEmPorArticuloPage
    }
];
let ListadoEmPorArticuloPageRoutingModule = class ListadoEmPorArticuloPageRoutingModule {
};
ListadoEmPorArticuloPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ListadoEmPorArticuloPageRoutingModule);



/***/ }),

/***/ 35451:
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo.page.ts ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ListadoEmPorArticuloPage": () => (/* binding */ ListadoEmPorArticuloPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _listado_em_por_articulo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./listado-em-por-articulo.page.html?ngResource */ 57532);
/* harmony import */ var _listado_em_por_articulo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./listado-em-por-articulo.page.scss?ngResource */ 94577);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../basePage */ 94552);







let ListadoEmPorArticuloPage = class ListadoEmPorArticuloPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, bodegaService) {
        super(ac);
        this.bodegaService = bodegaService;
        this.articulos = [];
        this.lotes = [];
        this.setCatalog();
    }
    ngOnInit() {
    }
    setCatalog() {
        this.cargandoArticulos = true;
        this.bodegaService.getArticulosConStock().subscribe(me => {
            this.cargandoArticulos = false;
            if (me && me.Error)
                this.show(me.Error);
            if (me && me.Articulos)
                this.articulos = me.Articulos;
        }, error => {
            this.cargandoArticulos = false;
            if (error && error.message)
                this.show(error.message);
            else
                this.show('Error al traer los articulos');
        });
    }
    onArticuloSelected(e, searchArticulo) {
        this.lotes = [];
        console.log(e);
        if (e && e.CodArticulo) {
            this.cargandoLotes = true;
            this.bodegaService.getLotesConStockByCodArticulo(e.CodArticulo).subscribe(me => {
                this.cargandoLotes = false;
                if (me && me.Error) {
                    this.show(me.Error);
                    return;
                }
                this.lotes = me.Lotes;
                console.log(this.lotes);
            }, error => {
                this.cargandoLotes = false;
                if (error && error.message)
                    this.show(error.message);
                else
                    this.show('Error al traer los lotes');
            });
        }
    }
};
ListadoEmPorArticuloPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.AlertController },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices }
];
ListadoEmPorArticuloPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-listado-em-por-articulo',
        template: _listado_em_por_articulo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_listado_em_por_articulo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ListadoEmPorArticuloPage);



/***/ }),

/***/ 59774:
/*!************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em/listado-em-routing.module.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ListadoEMPageRoutingModule": () => (/* binding */ ListadoEMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _listado_em_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./listado-em.page */ 67061);




const routes = [
    {
        path: '',
        component: _listado_em_page__WEBPACK_IMPORTED_MODULE_0__.ListadoEMPage
    }
];
let ListadoEMPageRoutingModule = class ListadoEMPageRoutingModule {
};
ListadoEMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ListadoEMPageRoutingModule);



/***/ }),

/***/ 67061:
/*!**************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em/listado-em.page.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ListadoEMPage": () => (/* binding */ ListadoEMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _listado_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./listado-em.page.html?ngResource */ 6090);
/* harmony import */ var _listado_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./listado-em.page.scss?ngResource */ 97272);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../basePage */ 94552);








let ListadoEMPage = class ListadoEMPage extends _basePage__WEBPACK_IMPORTED_MODULE_4__.BasePage {
    constructor(ac, catalogService, bodegaService) {
        super(ac);
        this.catalogService = catalogService;
        this.bodegaService = bodegaService;
        this.proveedores = [];
        this.entradas = [];
        this.cargandoEM = false;
        this.cargandoProveedores = false;
        this.setCatalog();
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'catalogProveedoresEM') {
                this.setCatalog();
                console.log("Actualizado Proveedores");
            }
        });
    }
    ngOnInit() {
    }
    setCatalog() {
        this.cargandoProveedores = true;
        this.proveedores = this.catalogService.getCatalogByName('catalogProveedoresEM');
        this.cargandoProveedores = false;
    }
    onProveedorSelected(e, searchProveedores) {
        this.entradas = [];
        //console.log(e);
        if (e && e.Codigo) {
            this.cargandoEM = true;
            this.bodegaService.getEMByProveedor(e.Codigo).subscribe(me => {
                this.cargandoEM = false;
                if (me && me.Error) {
                    this.show(me.Error);
                    return;
                }
                this.entradas = me.EntradasMercancia;
            }, error => {
                this.cargandoEM = false;
                if (error && error.message)
                    this.show(error.message);
                else
                    this.show('Error al traer las Entradas de Mercancía');
            });
        }
    }
};
ListadoEMPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices }
];
ListadoEMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-listado-em',
        template: _listado_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_listado_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ListadoEMPage);



/***/ }),

/***/ 98820:
/*!******************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/tipo-em/tipo-em-routing.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TipoEMPageRoutingModule": () => (/* binding */ TipoEMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _tipo_em_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tipo-em.page */ 38161);




const routes = [
    {
        path: '',
        component: _tipo_em_page__WEBPACK_IMPORTED_MODULE_0__.TipoEMPage
    }
];
let TipoEMPageRoutingModule = class TipoEMPageRoutingModule {
};
TipoEMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], TipoEMPageRoutingModule);



/***/ }),

/***/ 38161:
/*!********************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/tipo-em/tipo-em.page.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TipoEMPage": () => (/* binding */ TipoEMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _tipo_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tipo-em.page.html?ngResource */ 37545);
/* harmony import */ var _tipo_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tipo-em.page.scss?ngResource */ 42511);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 52816);





let TipoEMPage = class TipoEMPage {
    constructor(route) {
        this.route = route;
    }
    ngOnInit() {
    }
    ir() {
        let path = null;
        switch (this.tipoEm) {
            case 'porProveedor':
                path = 'tabs/listadoEmPorProveedor';
                break;
            case 'porArticulo':
                path = 'tabs/listadoEmPorArticulo';
                break;
        }
        if (path)
            this.route.navigateByUrl(path);
    }
};
TipoEMPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router }
];
TipoEMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-tipo-em',
        template: _tipo_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_tipo_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], TipoEMPage);



/***/ }),

/***/ 38120:
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje-routing.module.ts ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MoverArticuloDePesajePageRoutingModule": () => (/* binding */ MoverArticuloDePesajePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _mover_articulo_de_pesaje_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mover-articulo-de-pesaje.page */ 58738);




const routes = [
    {
        path: '',
        component: _mover_articulo_de_pesaje_page__WEBPACK_IMPORTED_MODULE_0__.MoverArticuloDePesajePage
    }
];
let MoverArticuloDePesajePageRoutingModule = class MoverArticuloDePesajePageRoutingModule {
};
MoverArticuloDePesajePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], MoverArticuloDePesajePageRoutingModule);



/***/ }),

/***/ 58738:
/*!****************************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje.page.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MoverArticuloDePesajePage": () => (/* binding */ MoverArticuloDePesajePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _mover_articulo_de_pesaje_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mover-articulo-de-pesaje.page.html?ngResource */ 16957);
/* harmony import */ var _mover_articulo_de_pesaje_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mover-articulo-de-pesaje.page.scss?ngResource */ 22543);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);









let MoverArticuloDePesajePage = class MoverArticuloDePesajePage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(bodegaService, ac, userService, headerService) {
        super(ac);
        this.bodegaService = bodegaService;
        this.ac = ac;
        this.userService = userService;
        this.headerService = headerService;
        this.ms = {};
        this.transfiriendo = false;
        this.borrarLogServer = false;
        this.cargandoInfoLote = false;
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/sacarDePesaje') {
                this.borrarLogServer = true;
            }
        });
    }
    ngOnInit() {
        console.log(this.userService.currentUser);
        console.log(src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto);
    }
    setClientId(clientId) {
        this.clientId = clientId;
    }
    onClearServeNotification() {
        //requerido para que funcione la lógica de encerado
        this.borrarLogServer = false;
    }
    loteArticuloChange(lote) {
        console.log(src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto);
        if (src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.bodegaPorDefectoMAT() != 'ok') {
            this.show(src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.bodegaPorDefectoMAT());
            return;
        }
        var param = {};
        param.CodBodegaMat = src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices.codBodegaPorDefecto;
        param.Lote = lote;
        this.ms.detalleLote = {};
        this.borrarLogServer = true;
        this.cargandoInfoLote = true;
        this.bodegaService.getDetalleLotePesaje(param).subscribe(me => {
            this.cargandoInfoLote = false;
            console.log(me);
            if (me && me.error) {
                this.show(me.error);
                return;
            }
            if (!me)
                this.show("El lote " + lote + " no se encuentra en pesaje!!");
            else
                this.ms.detalleLote = me;
        }, error => {
            this.cargandoInfoLote = false;
            if (error && error.message)
                this.show(error.message);
        });
    }
    clearLote() {
        this.borrarLogServer = true;
        console.log('clear');
        this.ms = {};
    }
    onReadQrError(error) {
        if (error) {
            console.log(error);
            this.show(error);
        }
    }
    transferir() {
        if (!this.valid())
            return;
        this.ms.ClientId = this.clientId;
        this.ms.Responsable = this.userService.currentUser.Nombre;
        console.log(this.ms);
        this.transfiriendo = true;
        this.bodegaService.transferFromPesajeToMat(this.ms).subscribe(me => {
            console.log(me);
            this.transfiriendo = false;
            if (me.Error)
                this.show('Error: ' + me.Error);
            else {
                if (me.Id > 0) {
                    var msg = "Transferencia Exitosa en SAP TS Num: " + me.DocNum;
                    this.show(msg);
                    this.limpiarPantalla();
                }
            }
        }, error => {
            this.transfiriendo = false;
            console.log(error);
            if (error && error.message)
                this.show(error.message);
        });
        console.log(this.ms);
    }
    limpiarPantalla() {
        this.ms = {};
    }
    valid() {
        if (!this.ms) {
            this.show('No se han seleccionado los datos requeridos!!');
            return false;
        }
        if (!this.ms.detalleLote) {
            this.show('De seleccionar el Lote a moverse!!');
            return false;
        }
        if (!this.ms.UbicacionMatDestino) {
            this.show('Debe seleccionar la ubicación de destino!!');
            return false;
        }
        return true;
    }
};
MoverArticuloDePesajePage.ctorParameters = () => [
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_5__.HeaderServices }
];
MoverArticuloDePesajePage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-mover-articulo-de-pesaje',
        template: _mover_articulo_de_pesaje_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_mover_articulo_de_pesaje_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], MoverArticuloDePesajePage);



/***/ }),

/***/ 19702:
/*!**************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/picking-produccion-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PickingProduccionPageRoutingModule": () => (/* binding */ PickingProduccionPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _picking_produccion_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./picking-produccion.page */ 79380);




const routes = [
    {
        path: '',
        component: _picking_produccion_page__WEBPACK_IMPORTED_MODULE_0__.PickingProduccionPage
    },
    {
        path: 'procesar-picking-produccion',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_pages_bodega_picking-produccion_procesar-picking-produccion_procesar-picking--8250f1"), __webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_picking-produccion_procesar-picking-produccion_procesar-picking-producci-239c6b")]).then(__webpack_require__.bind(__webpack_require__, /*! ./procesar-picking-produccion/procesar-picking-produccion.module */ 82432)).then(m => m.ProcesarPickingProduccionPageModule)
    }
];
let PickingProduccionPageRoutingModule = class PickingProduccionPageRoutingModule {
};
PickingProduccionPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PickingProduccionPageRoutingModule);



/***/ }),

/***/ 79380:
/*!****************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/picking-produccion.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PickingProduccionPage": () => (/* binding */ PickingProduccionPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _picking_produccion_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./picking-produccion.page.html?ngResource */ 71723);
/* harmony import */ var _picking_produccion_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./picking-produccion.page.scss?ngResource */ 77230);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_solicitudTrasladoService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/solicitudTrasladoService */ 42091);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/userServices */ 48048);










let PickingProduccionPage = class PickingProduccionPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, stService, route) {
        super(ac);
        this.stService = stService;
        this.route = route;
        this.filtro = {};
        this.procesando = false;
        this.numSts = 0;
        //cuando se finaliza el picking
        this.stService.onTransferirComponentesCompleated().subscribe(p => {
            console.log('actualizar lista de OFs!!');
            this.getSt_OfLiberadas(true);
        });
    }
    ngOnInit() {
    }
    getSt_OfLiberadas(despuesDeTrasnsferir = false) {
        this.numSts = 0;
        this.procesando = true;
        if (src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__.UserServices.bodegaPorDefectoMAT() != 'ok') {
            this.show(src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__.UserServices.bodegaPorDefectoMAT());
            return;
        }
        this.filtro.CodBodegaMat = src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__.UserServices.codBodegaPorDefecto;
        this.stService.getSts_OfLiberadas(this.filtro).subscribe(me => {
            this.procesando = false;
            if (me.error) {
                this.show(me.error);
                return;
            }
            this.sts = me.sts;
            console.log(this.sts);
            this.numSts = this.sts.length;
            if (!despuesDeTrasnsferir && this.numSts == 0)
                this.show("No se ha encontrado ninguna solicitud de traslado asociada a OF Liberadas con los criterios seleccionados!!");
        }, error => {
            if (error) {
                console.log(error);
                this.show(error.message);
                this.procesando = false;
            }
        });
    }
    procesarPicking(st) {
        src_app_services_solicitudTrasladoService__WEBPACK_IMPORTED_MODULE_2__.SolicitudTrasladoServices.currentST = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_4__.ObjectUtils.getObjectCopy(st);
        //console.log(st);
        //console.log(SolicitudTrasladoServices.currentST);
        this.route.navigateByUrl('tabs/procesarPickingProduccion');
    }
};
PickingProduccionPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: src_app_services_solicitudTrasladoService__WEBPACK_IMPORTED_MODULE_2__.SolicitudTrasladoServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router }
];
PickingProduccionPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-picking-produccion',
        template: _picking_produccion_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_picking_produccion_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PickingProduccionPage);



/***/ }),

/***/ 16071:
/*!************************************************************************!*\
  !*** ./src/app/pages/bodega/print-qr-em/print-qr-em-routing.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrintQrEMPageRoutingModule": () => (/* binding */ PrintQrEMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _print_qr_em_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./print-qr-em.page */ 45627);




const routes = [
    {
        path: '',
        component: _print_qr_em_page__WEBPACK_IMPORTED_MODULE_0__.PrintQrEMPage
    }
];
let PrintQrEMPageRoutingModule = class PrintQrEMPageRoutingModule {
};
PrintQrEMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PrintQrEMPageRoutingModule);



/***/ }),

/***/ 60945:
/*!***********************************************************************************************!*\
  !*** ./src/app/pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo-routing.module.ts ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptPagosEfectivoPageRoutingModule": () => (/* binding */ RptPagosEfectivoPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _rpt_pagos_efectivo_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-pagos-efectivo.page */ 86623);




const routes = [
    {
        path: '',
        component: _rpt_pagos_efectivo_page__WEBPACK_IMPORTED_MODULE_0__.RptPagosEfectivoPage
    }
];
let RptPagosEfectivoPageRoutingModule = class RptPagosEfectivoPageRoutingModule {
};
RptPagosEfectivoPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RptPagosEfectivoPageRoutingModule);



/***/ }),

/***/ 86623:
/*!*************************************************************************************!*\
  !*** ./src/app/pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo.page.ts ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptPagosEfectivoPage": () => (/* binding */ RptPagosEfectivoPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _rpt_pagos_efectivo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-pagos-efectivo.page.html?ngResource */ 47969);
/* harmony import */ var _rpt_pagos_efectivo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rpt-pagos-efectivo.page.scss?ngResource */ 82438);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_vendedorNegocioServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/vendedorNegocioServices */ 49829);





let RptPagosEfectivoPage = class RptPagosEfectivoPage {
    constructor(vendedorService) {
        this.vendedorService = vendedorService;
        this.pagosEfectivo = [];
        this.vendedorService.getPagosEfectivo().subscribe(resp => {
            console.log(resp);
            this.pagosEfectivo = resp;
        });
    }
    ngOnInit() {
    }
};
RptPagosEfectivoPage.ctorParameters = () => [
    { type: src_app_services_vendedorNegocioServices__WEBPACK_IMPORTED_MODULE_2__.VendedorServices }
];
RptPagosEfectivoPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-rpt-pagos-efectivo',
        template: _rpt_pagos_efectivo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_rpt_pagos_efectivo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RptPagosEfectivoPage);



/***/ }),

/***/ 2246:
/*!***************************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/contenedor-ficheros/contenedor-ficheros.page.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ContenedorFicherosPage": () => (/* binding */ ContenedorFicherosPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _contenedor_ficheros_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./contenedor-ficheros.page.html?ngResource */ 17348);
/* harmony import */ var _contenedor_ficheros_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./contenedor-ficheros.page.scss?ngResource */ 52986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);




let ContenedorFicherosPage = class ContenedorFicherosPage {
    constructor() {
        this.data = []; //el arreglo debe tener un miembro name sino da error
    }
    ngOnInit() {
    }
};
ContenedorFicherosPage.ctorParameters = () => [];
ContenedorFicherosPage.propDecorators = {
    data: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }],
    tipoUnidad: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input }]
};
ContenedorFicherosPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
        selector: 'app-contenedor-ficheros',
        template: _contenedor_ficheros_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_contenedor_ficheros_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ContenedorFicherosPage);



/***/ }),

/***/ 64650:
/*!***************************************************************!*\
  !*** ./src/app/pages/vmf/ficheros/ficheros-routing.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FicherosPageRoutingModule": () => (/* binding */ FicherosPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ficheros_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ficheros.page */ 44727);




const routes = [
    {
        path: '',
        component: _ficheros_page__WEBPACK_IMPORTED_MODULE_0__.FicherosPage
    }
];
let FicherosPageRoutingModule = class FicherosPageRoutingModule {
};
FicherosPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], FicherosPageRoutingModule);



/***/ }),

/***/ 44727:
/*!*****************************************************!*\
  !*** ./src/app/pages/vmf/ficheros/ficheros.page.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FicherosPage": () => (/* binding */ FicherosPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _ficheros_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ficheros.page.html?ngResource */ 89099);
/* harmony import */ var _ficheros_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ficheros.page.scss?ngResource */ 80612);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);





let FicherosPage = class FicherosPage {
    constructor(catalogService) {
        this.catalogService = catalogService;
        this.dataFichero = [];
        this.medicos = [];
        this.especialidades = [];
        this.ciudades = [];
        this.cadenaFarmacias = [];
        this.result = [];
        this.farmacias = [];
        this.filtro = {};
        this.setCatalogos();
    }
    ngOnInit() {
    }
    buscar() {
        if (this.tipoFichero == 'medico')
            this.buscarMedico();
        if (this.tipoFichero == 'farmacia')
            this.buscarFarmacia();
        //filtros comunes:
        if (this.filtro.ciudad) {
            this.result = this.result.filter(m => m.ciudad == this.filtro.ciudad.name);
        }
        console.log(this.filtro);
    }
    buscarMedico() {
        this.result = this.medicos;
        if (this.filtro.medico) {
            this.result = this.result.filter(m => m.id == this.filtro.medico.id);
        }
        if (this.filtro.especialidad) {
            this.result = this.result.filter(m => m.especialidad_id == this.filtro.especialidad.id);
        }
    }
    buscarFarmacia() {
        this.result = this.farmacias;
        if (this.filtro.farmacia) {
            this.result = this.result.filter(f => f.id == this.filtro.farmacia.id);
        }
        if (this.filtro.cadena) {
            this.result = this.result.filter(f => f.tipoFarmacia == this.filtro.cadena.name);
        }
    }
    setCatalogos() {
        this.medicos = this.catalogService.getCatalogByName('medicos');
        this.especialidades = this.catalogService.getCatalogByName('especialidades');
        this.medicos.forEach(m => m.name = m.medico);
        console.log(this.medicos);
        this.farmacias = this.catalogService.getCatalogByName('farmacias');
        this.setCadenaFarmacias();
        this.farmacias.forEach(f => f.name = f.farmacia);
        console.log(this.farmacias);
        this.setCiudad();
    }
    setCadenaFarmacias() {
        this.cadenaFarmacias = [];
        if (this.farmacias) {
            this.farmacias.forEach(f => {
                if (!this.cadenaFarmacias.some(c => c.name == f.tipoFarmacia))
                    this.cadenaFarmacias.push({ name: f.tipoFarmacia });
            });
        }
    }
    setCiudad() {
        this.ciudades = [];
        if (this.medicos) {
            this.medicos.forEach(m => {
                if (!this.ciudades.some(c => c.name == m.ciudad))
                    this.ciudades.push({ name: m.ciudad });
            });
        }
        if (this.farmacias) {
            this.farmacias.forEach(f => {
                if (!this.ciudades.some(c => c.name == f.ciudad))
                    this.ciudades.push({ name: f.ciudad });
            });
        }
    }
    onFicheroSelected(e) {
        console.log(this.tipoFichero);
    }
};
FicherosPage.ctorParameters = () => [
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices }
];
FicherosPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-ficheros',
        template: _ficheros_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_ficheros_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], FicherosPage);



/***/ }),

/***/ 33536:
/*!********************************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/analisis-pre-visita/analisis-pre-visita-routing.module.ts ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AnalisisPreVisitaPageRoutingModule": () => (/* binding */ AnalisisPreVisitaPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _analisis_pre_visita_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./analisis-pre-visita.page */ 27889);




const routes = [
    {
        path: '',
        component: _analisis_pre_visita_page__WEBPACK_IMPORTED_MODULE_0__.AnalisisPreVisitaPage
    }
];
let AnalisisPreVisitaPageRoutingModule = class AnalisisPreVisitaPageRoutingModule {
};
AnalisisPreVisitaPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], AnalisisPreVisitaPageRoutingModule);



/***/ }),

/***/ 27889:
/*!**********************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/analisis-pre-visita/analisis-pre-visita.page.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AnalisisPreVisitaPage": () => (/* binding */ AnalisisPreVisitaPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _analisis_pre_visita_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./analisis-pre-visita.page.html?ngResource */ 85623);
/* harmony import */ var _analisis_pre_visita_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./analisis-pre-visita.page.scss?ngResource */ 88191);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/visitaServices */ 92444);










let AnalisisPreVisitaPage = class AnalisisPreVisitaPage extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, catalogService, headerService, ruter, visitaService) {
        super(ac);
        this.catalogService = catalogService;
        this.headerService = headerService;
        this.ruter = ruter;
        this.visitaService = visitaService;
        this.visitasAnteriores = [];
        this.currentRuta = {};
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/analisisPreVisita') {
                this.currentRuta = src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_5__.VisitaServices.currentRuta;
                this.setVisitasAnteriores();
            }
        });
    }
    ngOnInit() { }
    setVisitasAnteriores() {
        if (this.currentRuta) {
            const visitas = this.catalogService.getCatalogByName('visitasCicloAnterior');
            this.visitasAnteriores = visitas.filter(v => v.idUnidadVisita == this.currentRuta.idUnidadVisita && v.tipo == this.currentRuta.tipo);
        }
    }
    verVisita(visita) {
        if (!visita.lineas) {
            this.visitaService.getLineasVisita(visita).subscribe(lineas => {
                visita.lineas = lineas;
                this.actualizarCacheVisitas(visita);
                this.mostrarVisita(visita);
            }, error => {
                console.log(error);
                var msg = "Problemas de comunicación a internet, intente mas tarde!! ";
                if (error && error.message)
                    msg += error.message;
                this.show(msg);
            });
        }
        else
            this.mostrarVisita(visita);
    }
    actualizarCacheVisitas(visita) {
    }
    mostrarVisita(visita) {
        const cacheVisita = this.mapVisita(visita);
        src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_5__.VisitaServices.cacheVisita = cacheVisita;
        console.log(cacheVisita);
        this.ruter.navigateByUrl('/tabs/registrarVisitaDetalle');
    }
    mapVisita(visita) {
        var lineas = [];
        console.log(visita);
        if (visita.lineas) {
            visita.lineas.forEach(l => {
                lineas.push({
                    articulo: { id: l.articulo_id, name: l.articulo },
                    cantidad: l.cantidad
                });
            });
        }
        return {
            esPrevisita: true,
            ciclo: visita.ciclo,
            fechaVisita: visita.fechaVisita,
            comentario: visita.comentario,
            idUnidad: visita.idUnidadVisita,
            tipoUnidad: visita.tipo,
            lineas: lineas,
            unidadVisita: visita.unidadVisita,
            personasVisita: visita.personasVisita
        };
    }
};
AnalisisPreVisitaPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__.HeaderServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_5__.VisitaServices }
];
AnalisisPreVisitaPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-analisis-pre-visita',
        template: _analisis_pre_visita_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_analisis_pre_visita_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], AnalisisPreVisitaPage);



/***/ }),

/***/ 29831:
/*!**********************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-pedidos/rpt-pedidos-routing.module.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptPedidosPageRoutingModule": () => (/* binding */ RptPedidosPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _rpt_pedidos_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-pedidos.page */ 77958);




const routes = [
    {
        path: '',
        component: _rpt_pedidos_page__WEBPACK_IMPORTED_MODULE_0__.RptPedidosPage
    }
];
let RptPedidosPageRoutingModule = class RptPedidosPageRoutingModule {
};
RptPedidosPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RptPedidosPageRoutingModule);



/***/ }),

/***/ 77958:
/*!************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-pedidos/rpt-pedidos.page.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptPedidosPage": () => (/* binding */ RptPedidosPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _rpt_pedidos_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-pedidos.page.html?ngResource */ 31008);
/* harmony import */ var _rpt_pedidos_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rpt-pedidos.page.scss?ngResource */ 47598);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/pedidoServices */ 30265);








let RptPedidosPage = class RptPedidosPage extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, headerService, pedidoService) {
        super(ac);
        this.headerService = headerService;
        this.pedidoService = pedidoService;
        this.filtroAplicado = {};
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/rptPedidos') {
                if (src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_4__.PedidoServices.filtroReporte) {
                    this.filtroAplicado = src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_4__.PedidoServices.filtroReporte;
                    this.procesando = true;
                    pedidoService.getPedidos(src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_4__.PedidoServices.filtroReporte).subscribe(me => {
                        this.procesando = false;
                        this.mostrarFiltro = true;
                        if (me.error)
                            this.show(me.error);
                        else {
                            src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_4__.PedidoServices.filtroReporte = null;
                            this.pedidos = me;
                            console.log(me);
                        }
                    }, error => {
                        this.procesando = false;
                        if (error && error.message)
                            this.show(error.message);
                        else
                            this.show('No hay como conectarse con el servidor!!');
                    });
                }
            }
        });
    }
    ngOnInit() {
    }
};
RptPedidosPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.AlertController },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_3__.HeaderServices },
    { type: src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_4__.PedidoServices }
];
RptPedidosPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-rpt-pedidos',
        template: _rpt_pedidos_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_rpt_pedidos_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RptPedidosPage);



/***/ }),

/***/ 67816:
/*!**************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-productos/rpt-productos-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptProductosPageRoutingModule": () => (/* binding */ RptProductosPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _rpt_productos_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-productos.page */ 91899);




const routes = [
    {
        path: '',
        component: _rpt_productos_page__WEBPACK_IMPORTED_MODULE_0__.RptProductosPage
    }
];
let RptProductosPageRoutingModule = class RptProductosPageRoutingModule {
};
RptProductosPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RptProductosPageRoutingModule);



/***/ }),

/***/ 91899:
/*!****************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-productos/rpt-productos.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptProductosPage": () => (/* binding */ RptProductosPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _rpt_productos_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-productos.page.html?ngResource */ 32235);
/* harmony import */ var _rpt_productos_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rpt-productos.page.scss?ngResource */ 24188);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);








let RptProductosPage = class RptProductosPage extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, catalogService, hs) {
        super(ac);
        this.catalogService = catalogService;
        this.hs = hs;
        this.productos = [];
        this.hs.onPageChanged().subscribe(urlPage => {
            if (urlPage == '/tabs/rptProductos')
                this.cartgarReporte();
        });
        this.catalogService.onSyncMessage().subscribe(msg => {
            this.loadingMsg = msg;
        });
    }
    ngOnInit() { }
    cartgarReporte() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            this.procesando = true;
            const catalogName = 'inventario';
            let call = this.catalogService.onCacheCatalogUpdated().subscribe(me => {
                if (me == catalogName) {
                    call.unsubscribe();
                    this.procesando = false;
                    const inventario = this.catalogService.getCatalogByName(catalogName);
                    console.log(inventario);
                    this.mapInventario(inventario);
                }
            });
            this.catalogService.syncOneCatalog(catalogName);
            this.procesando = true;
        });
    }
    mapInventario(inventario) {
        let tipoArticulos = [];
        this.productos = [];
        inventario.forEach(i => {
            if (!tipoArticulos.includes(i.tipoArticulo))
                tipoArticulos.push(i.tipoArticulo);
        });
        tipoArticulos.forEach(tp => {
            this.productos.push({
                tipoProducto: tp,
                productos: inventario.filter(i => i.tipoArticulo == tp)
            });
        });
    }
};
RptProductosPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__.HeaderServices }
];
RptProductosPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-rpt-productos',
        template: _rpt_productos_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_rpt_productos_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RptProductosPage);



/***/ }),

/***/ 40215:
/*!**********************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-visitas/rpt-visitas-routing.module.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptVisitasPageRoutingModule": () => (/* binding */ RptVisitasPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _rpt_visitas_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-visitas.page */ 50404);




const routes = [
    {
        path: '',
        component: _rpt_visitas_page__WEBPACK_IMPORTED_MODULE_0__.RptVisitasPage
    }
];
let RptVisitasPageRoutingModule = class RptVisitasPageRoutingModule {
};
RptVisitasPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RptVisitasPageRoutingModule);



/***/ }),

/***/ 50404:
/*!************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-visitas/rpt-visitas.page.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RptVisitasPage": () => (/* binding */ RptVisitasPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _rpt_visitas_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rpt-visitas.page.html?ngResource */ 56848);
/* harmony import */ var _rpt_visitas_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./rpt-visitas.page.scss?ngResource */ 54238);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/visitaServices */ 92444);








let RptVisitasPage = class RptVisitasPage extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, visitaService, headerService) {
        super(ac);
        this.headerService = headerService;
        this.filtroAplicado = {};
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/rptVisitas') {
                if (src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_4__.VisitaServices.filtroReporte) {
                    this.filtroAplicado = src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_4__.VisitaServices.filtroReporte;
                    this.procesando = true;
                    visitaService.getVisitas(src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_4__.VisitaServices.filtroReporte).subscribe(me => {
                        console.log(me);
                        this.procesando = false;
                        this.mostrarFiltro = true;
                        if (me.error) {
                            console.log(me.error);
                            this.show(me.error);
                        }
                        else {
                            src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_4__.VisitaServices.filtroReporte = null;
                            this.visitas = me;
                        }
                    });
                }
            }
        });
    }
    ngOnInit() {
    }
};
RptVisitasPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.AlertController },
    { type: src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_4__.VisitaServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_3__.HeaderServices }
];
RptVisitasPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-rpt-visitas',
        template: _rpt_visitas_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_rpt_visitas_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RptVisitasPage);



/***/ }),

/***/ 55897:
/*!***********************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/vmf-reportes-routing.module.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VmfReportesPageRoutingModule": () => (/* binding */ VmfReportesPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _vmf_reportes_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./vmf-reportes.page */ 52179);




const routes = [
    {
        path: '',
        component: _vmf_reportes_page__WEBPACK_IMPORTED_MODULE_0__.VmfReportesPage
    },
    {
        path: 'rpt-productos',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_vmf-reportes_rpt-productos_rpt-productos_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./rpt-productos/rpt-productos.module */ 65804)).then(m => m.RptProductosPageModule)
    },
    {
        path: 'rpt-visitas',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_vmf-reportes_rpt-visitas_rpt-visitas_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./rpt-visitas/rpt-visitas.module */ 2616)).then(m => m.RptVisitasPageModule)
    },
    {
        path: 'rpt-pedidos',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_vmf-reportes_rpt-pedidos_rpt-pedidos_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./rpt-pedidos/rpt-pedidos.module */ 93004)).then(m => m.RptPedidosPageModule)
    }
];
let VmfReportesPageRoutingModule = class VmfReportesPageRoutingModule {
};
VmfReportesPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], VmfReportesPageRoutingModule);



/***/ }),

/***/ 52179:
/*!*************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/vmf-reportes.page.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VmfReportesPage": () => (/* binding */ VmfReportesPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _vmf_reportes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./vmf-reportes.page.html?ngResource */ 29968);
/* harmony import */ var _vmf_reportes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./vmf-reportes.page.scss?ngResource */ 80725);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_networkServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/networkServices */ 60404);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/visitaServices */ 92444);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/pedidoServices */ 30265);












let VmfReportesPage = class VmfReportesPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, catalogService, ns, router, us) {
        super(ac);
        this.catalogService = catalogService;
        this.router = router;
        this.us = us;
        this.filtro = {};
        this.ciclos = this.catalogService.getCatalogByName('ciclos');
        ns.onNetworkChange().subscribe(online => this.online = online);
    }
    ngOnInit() { }
    generarReporte() {
        if (!this.valid())
            return;
        if (this.reporteEscogido == 'productos')
            this.router.navigateByUrl('tabs/rptProductos');
        this.filtro.email = this.us.currentUser.correo;
        console.log(this.filtro);
        if (this.reporteEscogido == 'visitas') {
            src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_5__.VisitaServices.filtroReporte = this.filtro;
            this.router.navigateByUrl('tabs/rptVisitas');
        }
        if (this.reporteEscogido == 'pedidos') {
            src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_7__.PedidoServices.filtroReporte = this.filtro;
            this.router.navigateByUrl('tabs/rptPedidos');
        }
    }
    valid() {
        if (!this.reporteEscogido) {
            this.show("Debe seleccionar el tipo de reporte a generarse!!");
            return false;
        }
        if (this.reporteEscogido == 'visitas' && !this.filtro.cicloSeleccionado) {
            this.show("Debe seleccionar el ciclo del reporte!!");
            return false;
        }
        if (this.reporteEscogido == 'pedidos' && !this.filtro.fechaDesde) {
            this.show("Debe seleccionar la fecha desde!!");
            return false;
        }
        if (this.reporteEscogido == 'pedidos' && !this.filtro.fechaHasta) {
            this.show("Debe seleccionar la fecha Hasta!!");
            return false;
        }
        if (this.reporteEscogido == 'pedidos' && this.filtro.fechaDesde > this.filtro.fechaHasta) {
            this.show("La fecha desde debe ser menor que la fecha hasta!!");
            return false;
        }
        if (!this.online) {
            this.show("Debe estar conectado a internet para generar los reportes!!");
            return false;
        }
        return true;
    }
};
VmfReportesPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices },
    { type: src_app_services_networkServices__WEBPACK_IMPORTED_MODULE_4__.NetworkServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_9__.Router },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_6__.UserServices }
];
VmfReportesPage = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-vmf-reportes',
        template: _vmf_reportes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_vmf_reportes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], VmfReportesPage);



/***/ }),

/***/ 7942:
/*!***********************************!*\
  !*** ./src/app/tabs/tabs.page.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TabsPage": () => (/* binding */ TabsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _tabs_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tabs.page.html?ngResource */ 65230);
/* harmony import */ var _tabs_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tabs.page.scss?ngResource */ 94710);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _services_headerServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/headerServices */ 55493);
/* harmony import */ var _services_notificationServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/notificationServices */ 58600);
/* harmony import */ var _services_orderServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/orderServices */ 30891);
/* harmony import */ var _services_tabServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/tabServices */ 30884);
/* harmony import */ var _services_userServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../services/userServices */ 48048);
/* harmony import */ var _services_loginServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../services/loginServices */ 91581);












let TabsPage = class TabsPage {
    constructor(headerServices, notificacionService, orderService, route, actionSheetController, userServices, tabsevice) {
        this.headerServices = headerServices;
        this.notificacionService = notificacionService;
        this.orderService = orderService;
        this.route = route;
        this.actionSheetController = actionSheetController;
        this.userServices = userServices;
        this.numNotifications = 0;
        this.selectedConfig = false;
        this.homeCss = 'selected';
        this.clientCss = 'unselected';
        this.notificationCss = 'unselected';
        this.configCss = 'unselected';
        tabsevice.onMarcAsTouched().subscribe(tabTitle => {
            this.markAsSelected(tabTitle);
        });
        this.notificacionService.onNumNofificationChange().subscribe(numNotifications => {
            this.numNotifications = numNotifications;
        });
        notificacionService.prepareNotifications();
        this.mostrarLogoVmf = _services_loginServices__WEBPACK_IMPORTED_MODULE_7__.LoginServices.mostrarDashboardsVmf;
    }
    selectTab(tabTitle) {
        if (!this.orderService.isEditing) {
            this.goTo(tabTitle);
        }
        else {
            this.presentActionSheet(tabTitle);
        }
    }
    goTo(tabTitle) {
        let url = null;
        switch (tabTitle) {
            case 'Inicio':
                url = 'tabs/home';
                break;
            case 'Cliente':
                url = 'tabs/client';
                break;
            case 'Notificaciones':
                url = 'tabs/notification';
                break;
            case 'Configuraciones':
                url = 'tabs/config';
                break;
            case 'Ayuda':
                break;
        }
        this.markAsSelected(tabTitle);
        if (url) {
            this.route.navigateByUrl(url);
        }
    }
    markAsSelected(tabTitle) {
        switch (tabTitle) {
            case 'Inicio':
                this.homeCss = 'selected';
                this.clientCss = 'unselected';
                this.notificationCss = 'unselected';
                this.configCss = 'unselected';
                break;
            case 'Cliente':
                this.homeCss = 'unselected';
                this.clientCss = 'selected';
                this.notificationCss = 'unselected';
                this.configCss = 'unselected';
                break;
            case 'Notificaciones':
                this.homeCss = 'unselected';
                this.clientCss = 'unselected';
                this.notificationCss = 'selected';
                this.configCss = 'unselected';
                break;
            case 'Configuraciones':
                this.homeCss = 'unselected';
                this.clientCss = 'unselected';
                this.notificationCss = 'unselected';
                this.configCss = 'selected';
                break;
        }
    }
    presentActionSheet(tabTitle) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            const actionSheet = yield this.actionSheetController.create({
                header: 'Si abandona esta página se perderá el pedido. Está seguro de continuar sin guardar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Si',
                        handler: () => {
                            this.orderService.isEditing = false;
                            this.selectTab(tabTitle);
                        }
                    }, {
                        text: 'No',
                        role: 'cancel'
                    }]
            });
            yield actionSheet.present();
        });
    }
};
TabsPage.ctorParameters = () => [
    { type: _services_headerServices__WEBPACK_IMPORTED_MODULE_2__.HeaderServices },
    { type: _services_notificationServices__WEBPACK_IMPORTED_MODULE_3__.NotificationServices },
    { type: _services_orderServices__WEBPACK_IMPORTED_MODULE_4__.OrderServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_9__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ActionSheetController },
    { type: _services_userServices__WEBPACK_IMPORTED_MODULE_6__.UserServices },
    { type: _services_tabServices__WEBPACK_IMPORTED_MODULE_5__.TabServices }
];
TabsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-tabs',
        template: _tabs_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_tabs_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], TabsPage);



/***/ }),

/***/ 75800:
/*!*********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/button-active-eaaa6ece.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "c": () => (/* binding */ createButtonActiveGesture)
/* harmony export */ });
/* harmony import */ var _index_a66b15c9_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index-a66b15c9.js */ 23962);
/* harmony import */ var _haptic_9a9aa7ec_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./haptic-9a9aa7ec.js */ 70475);
/* harmony import */ var _index_41bf41f2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index-41bf41f2.js */ 77974);
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */




const createButtonActiveGesture = (el, isButton) => {
  let currentTouchedButton;
  let initialTouchedButton;
  const activateButtonAtPoint = (x, y, hapticFeedbackFn) => {
    if (typeof document === 'undefined') {
      return;
    }
    const target = document.elementFromPoint(x, y);
    if (!target || !isButton(target)) {
      clearActiveButton();
      return;
    }
    if (target !== currentTouchedButton) {
      clearActiveButton();
      setActiveButton(target, hapticFeedbackFn);
    }
  };
  const setActiveButton = (button, hapticFeedbackFn) => {
    currentTouchedButton = button;
    if (!initialTouchedButton) {
      initialTouchedButton = currentTouchedButton;
    }
    const buttonToModify = currentTouchedButton;
    (0,_index_a66b15c9_js__WEBPACK_IMPORTED_MODULE_0__.c)(() => buttonToModify.classList.add('ion-activated'));
    hapticFeedbackFn();
  };
  const clearActiveButton = (dispatchClick = false) => {
    if (!currentTouchedButton) {
      return;
    }
    const buttonToModify = currentTouchedButton;
    (0,_index_a66b15c9_js__WEBPACK_IMPORTED_MODULE_0__.c)(() => buttonToModify.classList.remove('ion-activated'));
    /**
     * Clicking on one button, but releasing on another button
     * does not dispatch a click event in browsers, so we
     * need to do it manually here. Some browsers will
     * dispatch a click if clicking on one button, dragging over
     * another button, and releasing on the original button. In that
     * case, we need to make sure we do not cause a double click there.
     */
    if (dispatchClick && initialTouchedButton !== currentTouchedButton) {
      currentTouchedButton.click();
    }
    currentTouchedButton = undefined;
  };
  return (0,_index_41bf41f2_js__WEBPACK_IMPORTED_MODULE_2__.createGesture)({
    el,
    gestureName: 'buttonActiveDrag',
    threshold: 0,
    onStart: ev => activateButtonAtPoint(ev.currentX, ev.currentY, _haptic_9a9aa7ec_js__WEBPACK_IMPORTED_MODULE_1__.a),
    onMove: ev => activateButtonAtPoint(ev.currentX, ev.currentY, _haptic_9a9aa7ec_js__WEBPACK_IMPORTED_MODULE_1__.b),
    onEnd: () => {
      clearActiveButton(true);
      (0,_haptic_9a9aa7ec_js__WEBPACK_IMPORTED_MODULE_1__.h)();
      initialTouchedButton = undefined;
    }
  });
};




/***/ }),

/***/ 17481:
/*!***********************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/dir-e8b767a8.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "i": () => (/* binding */ isRTL)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
/**
 * Returns `true` if the document or host element
 * has a `dir` set to `rtl`. The host value will always
 * take priority over the root document value.
 */
const isRTL = (hostEl) => {
  if (hostEl) {
    if (hostEl.dir !== '') {
      return hostEl.dir.toLowerCase() === 'rtl';
    }
  }
  return (document === null || document === void 0 ? void 0 : document.dir.toLowerCase()) === 'rtl';
};




/***/ }),

/***/ 71550:
/*!*********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/focus-visible-02bf7a99.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "startFocusVisible": () => (/* binding */ startFocusVisible)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const ION_FOCUSED = 'ion-focused';
const ION_FOCUSABLE = 'ion-focusable';
const FOCUS_KEYS = ['Tab', 'ArrowDown', 'Space', 'Escape', ' ', 'Shift', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'Home', 'End'];
const startFocusVisible = (rootEl) => {
  let currentFocus = [];
  let keyboardMode = true;
  const ref = (rootEl) ? rootEl.shadowRoot : document;
  const root = (rootEl) ? rootEl : document.body;
  const setFocus = (elements) => {
    currentFocus.forEach(el => el.classList.remove(ION_FOCUSED));
    elements.forEach(el => el.classList.add(ION_FOCUSED));
    currentFocus = elements;
  };
  const pointerDown = () => {
    keyboardMode = false;
    setFocus([]);
  };
  const onKeydown = (ev) => {
    keyboardMode = FOCUS_KEYS.includes(ev.key);
    if (!keyboardMode) {
      setFocus([]);
    }
  };
  const onFocusin = (ev) => {
    if (keyboardMode && ev.composedPath) {
      const toFocus = ev.composedPath().filter((el) => {
        if (el.classList) {
          return el.classList.contains(ION_FOCUSABLE);
        }
        return false;
      });
      setFocus(toFocus);
    }
  };
  const onFocusout = () => {
    if (ref.activeElement === root) {
      setFocus([]);
    }
  };
  ref.addEventListener('keydown', onKeydown);
  ref.addEventListener('focusin', onFocusin);
  ref.addEventListener('focusout', onFocusout);
  ref.addEventListener('touchstart', pointerDown);
  ref.addEventListener('mousedown', pointerDown);
  const destroy = () => {
    ref.removeEventListener('keydown', onKeydown);
    ref.removeEventListener('focusin', onFocusin);
    ref.removeEventListener('focusout', onFocusout);
    ref.removeEventListener('touchstart', pointerDown);
    ref.removeEventListener('mousedown', pointerDown);
  };
  return {
    destroy,
    setFocus
  };
};




/***/ }),

/***/ 82673:
/*!**************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/framework-delegate-0e9f0224.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "C": () => (/* binding */ CoreDelegate),
/* harmony export */   "a": () => (/* binding */ attachComponent),
/* harmony export */   "d": () => (/* binding */ detachComponent)
/* harmony export */ });
/* harmony import */ var D_DesarrolloSw_appMobile_CrmMobile_crm_mobile_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 71670);
/* harmony import */ var _helpers_6e1e5b65_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers-6e1e5b65.js */ 88345);


/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */


const attachComponent = /*#__PURE__*/function () {
  var _ref = (0,D_DesarrolloSw_appMobile_CrmMobile_crm_mobile_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (delegate, container, component, cssClasses, componentProps, inline) {
    if (delegate) {
      return delegate.attachViewToDom(container, component, componentProps, cssClasses);
    }

    if (!inline && typeof component !== 'string' && !(component instanceof HTMLElement)) {
      throw new Error('framework delegate is missing');
    }

    const el = typeof component === 'string' ? container.ownerDocument && container.ownerDocument.createElement(component) : component;

    if (cssClasses) {
      cssClasses.forEach(c => el.classList.add(c));
    }

    if (componentProps) {
      Object.assign(el, componentProps);
    }

    container.appendChild(el);
    yield new Promise(resolve => (0,_helpers_6e1e5b65_js__WEBPACK_IMPORTED_MODULE_1__.c)(el, resolve));
    return el;
  });

  return function attachComponent(_x, _x2, _x3, _x4, _x5, _x6) {
    return _ref.apply(this, arguments);
  };
}();

const detachComponent = (delegate, element) => {
  if (element) {
    if (delegate) {
      const container = element.parentElement;
      return delegate.removeViewFromDom(container, element);
    }

    element.remove();
  }

  return Promise.resolve();
};

const CoreDelegate = () => {
  let BaseComponent;
  let Reference;

  const attachViewToDom = /*#__PURE__*/function () {
    var _ref2 = (0,D_DesarrolloSw_appMobile_CrmMobile_crm_mobile_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (parentElement, userComponent, userComponentProps = {}, cssClasses = []) {
      BaseComponent = parentElement;
      /**
       * If passing in a component via the `component` props
       * we need to append it inside of our overlay component.
       */

      if (userComponent) {
        /**
         * If passing in the tag name, create
         * the element otherwise just get a reference
         * to the component.
         */
        const el = typeof userComponent === 'string' ? BaseComponent.ownerDocument && BaseComponent.ownerDocument.createElement(userComponent) : userComponent;
        /**
         * Add any css classes passed in
         * via the cssClasses prop on the overlay.
         */

        cssClasses.forEach(c => el.classList.add(c));
        /**
         * Add any props passed in
         * via the componentProps prop on the overlay.
         */

        Object.assign(el, userComponentProps);
        /**
         * Finally, append the component
         * inside of the overlay component.
         */

        BaseComponent.appendChild(el);
        yield new Promise(resolve => (0,_helpers_6e1e5b65_js__WEBPACK_IMPORTED_MODULE_1__.c)(el, resolve));
      } else if (BaseComponent.children.length > 0) {
        // If there is no component, then we need to create a new parent
        // element to apply the css classes to.
        const el = BaseComponent.ownerDocument && BaseComponent.ownerDocument.createElement('div');
        cssClasses.forEach(c => el.classList.add(c)); // Move each child from the original template to the new parent element.

        el.append(...BaseComponent.children); // Append the new parent element to the original parent element.

        BaseComponent.appendChild(el);
      }
      /**
       * Get the root of the app and
       * add the overlay there.
       */


      const app = document.querySelector('ion-app') || document.body;
      /**
       * Create a placeholder comment so that
       * we can return this component to where
       * it was previously.
       */

      Reference = document.createComment('ionic teleport');
      BaseComponent.parentNode.insertBefore(Reference, BaseComponent);
      app.appendChild(BaseComponent);
      return BaseComponent;
    });

    return function attachViewToDom(_x7, _x8) {
      return _ref2.apply(this, arguments);
    };
  }();

  const removeViewFromDom = () => {
    /**
     * Return component to where it was previously in the DOM.
     */
    if (BaseComponent && Reference) {
      Reference.parentNode.insertBefore(BaseComponent, Reference);
      Reference.remove();
    }

    return Promise.resolve();
  };

  return {
    attachViewToDom,
    removeViewFromDom
  };
};



/***/ }),

/***/ 70475:
/*!**************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/haptic-9a9aa7ec.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ hapticSelectionStart),
/* harmony export */   "b": () => (/* binding */ hapticSelectionChanged),
/* harmony export */   "c": () => (/* binding */ hapticSelection),
/* harmony export */   "d": () => (/* binding */ hapticImpact),
/* harmony export */   "h": () => (/* binding */ hapticSelectionEnd)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const HapticEngine = {
  getEngine() {
    const win = window;
    return (win.TapticEngine) || (win.Capacitor && win.Capacitor.isPluginAvailable('Haptics') && win.Capacitor.Plugins.Haptics);
  },
  available() {
    return !!this.getEngine();
  },
  isCordova() {
    return !!window.TapticEngine;
  },
  isCapacitor() {
    const win = window;
    return !!win.Capacitor;
  },
  impact(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    const style = this.isCapacitor() ? options.style.toUpperCase() : options.style;
    engine.impact({ style });
  },
  notification(options) {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    const style = this.isCapacitor() ? options.style.toUpperCase() : options.style;
    engine.notification({ style });
  },
  selection() {
    this.impact({ style: 'light' });
  },
  selectionStart() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    if (this.isCapacitor()) {
      engine.selectionStart();
    }
    else {
      engine.gestureSelectionStart();
    }
  },
  selectionChanged() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    if (this.isCapacitor()) {
      engine.selectionChanged();
    }
    else {
      engine.gestureSelectionChanged();
    }
  },
  selectionEnd() {
    const engine = this.getEngine();
    if (!engine) {
      return;
    }
    if (this.isCapacitor()) {
      engine.selectionEnd();
    }
    else {
      engine.gestureSelectionEnd();
    }
  }
};
/**
 * Trigger a selection changed haptic event. Good for one-time events
 * (not for gestures)
 */
const hapticSelection = () => {
  HapticEngine.selection();
};
/**
 * Tell the haptic engine that a gesture for a selection change is starting.
 */
const hapticSelectionStart = () => {
  HapticEngine.selectionStart();
};
/**
 * Tell the haptic engine that a selection changed during a gesture.
 */
const hapticSelectionChanged = () => {
  HapticEngine.selectionChanged();
};
/**
 * Tell the haptic engine we are done with a gesture. This needs to be
 * called lest resources are not properly recycled.
 */
const hapticSelectionEnd = () => {
  HapticEngine.selectionEnd();
};
/**
 * Use this to indicate success/failure/warning to the user.
 * options should be of the type `{ style: 'light' }` (or `medium`/`heavy`)
 */
const hapticImpact = (options) => {
  HapticEngine.impact(options);
};




/***/ }),

/***/ 60341:
/*!*************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/index-e3f61316.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ arrowBackSharp),
/* harmony export */   "b": () => (/* binding */ closeCircle),
/* harmony export */   "c": () => (/* binding */ chevronBack),
/* harmony export */   "d": () => (/* binding */ closeSharp),
/* harmony export */   "e": () => (/* binding */ searchSharp),
/* harmony export */   "f": () => (/* binding */ caretBackSharp),
/* harmony export */   "g": () => (/* binding */ arrowDown),
/* harmony export */   "h": () => (/* binding */ reorderTwoSharp),
/* harmony export */   "i": () => (/* binding */ chevronDown),
/* harmony export */   "j": () => (/* binding */ chevronForwardOutline),
/* harmony export */   "k": () => (/* binding */ ellipsisHorizontal),
/* harmony export */   "l": () => (/* binding */ chevronForward),
/* harmony export */   "m": () => (/* binding */ caretUpSharp),
/* harmony export */   "n": () => (/* binding */ caretDownSharp),
/* harmony export */   "o": () => (/* binding */ close),
/* harmony export */   "p": () => (/* binding */ menuOutline),
/* harmony export */   "q": () => (/* binding */ menuSharp),
/* harmony export */   "r": () => (/* binding */ reorderThreeOutline),
/* harmony export */   "s": () => (/* binding */ searchOutline)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
/* Ionicons v6.0.0, ES Modules */
const arrowBackSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Arrow Back</title><path stroke-linecap='square' stroke-miterlimit='10' stroke-width='48' d='M244 400L100 256l144-144M120 256h292' class='ionicon-fill-none'/></svg>";
const arrowDown = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Arrow Down</title><path stroke-linecap='round' stroke-linejoin='round' stroke-width='48' d='M112 268l144 144 144-144M256 392V100' class='ionicon-fill-none'/></svg>";
const caretBackSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Caret Back</title><path d='M368 64L144 256l224 192V64z'/></svg>";
const caretDownSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Caret Down</title><path d='M64 144l192 224 192-224H64z'/></svg>";
const caretUpSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Caret Up</title><path d='M448 368L256 144 64 368h384z'/></svg>";
const chevronBack = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Chevron Back</title><path stroke-linecap='round' stroke-linejoin='round' stroke-width='48' d='M328 112L184 256l144 144' class='ionicon-fill-none'/></svg>";
const chevronDown = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Chevron Down</title><path stroke-linecap='round' stroke-linejoin='round' stroke-width='48' d='M112 184l144 144 144-144' class='ionicon-fill-none'/></svg>";
const chevronForward = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Chevron Forward</title><path stroke-linecap='round' stroke-linejoin='round' stroke-width='48' d='M184 112l144 144-144 144' class='ionicon-fill-none'/></svg>";
const chevronForwardOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Chevron Forward</title><path stroke-linecap='round' stroke-linejoin='round' stroke-width='48' d='M184 112l144 144-144 144' class='ionicon-fill-none'/></svg>";
const close = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Close</title><path d='M289.94 256l95-95A24 24 0 00351 127l-95 95-95-95a24 24 0 00-34 34l95 95-95 95a24 24 0 1034 34l95-95 95 95a24 24 0 0034-34z'/></svg>";
const closeCircle = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Close Circle</title><path d='M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48zm75.31 260.69a16 16 0 11-22.62 22.62L256 278.63l-52.69 52.68a16 16 0 01-22.62-22.62L233.37 256l-52.68-52.69a16 16 0 0122.62-22.62L256 233.37l52.69-52.68a16 16 0 0122.62 22.62L278.63 256z'/></svg>";
const closeSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Close</title><path d='M400 145.49L366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49z'/></svg>";
const ellipsisHorizontal = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Ellipsis Horizontal</title><circle cx='256' cy='256' r='48'/><circle cx='416' cy='256' r='48'/><circle cx='96' cy='256' r='48'/></svg>";
const menuOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Menu</title><path stroke-linecap='round' stroke-miterlimit='10' d='M80 160h352M80 256h352M80 352h352' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const menuSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Menu</title><path d='M64 384h384v-42.67H64zm0-106.67h384v-42.66H64zM64 128v42.67h384V128z'/></svg>";
const reorderThreeOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Reorder Three</title><path stroke-linecap='round' stroke-linejoin='round' d='M96 256h320M96 176h320M96 336h320' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const reorderTwoSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Reorder Two</title><path stroke-linecap='square' stroke-linejoin='round' stroke-width='44' d='M118 304h276M118 208h276' class='ionicon-fill-none'/></svg>";
const searchOutline = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Search</title><path d='M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z' stroke-miterlimit='10' class='ionicon-fill-none ionicon-stroke-width'/><path stroke-linecap='round' stroke-miterlimit='10' d='M338.29 338.29L448 448' class='ionicon-fill-none ionicon-stroke-width'/></svg>";
const searchSharp = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' class='ionicon' viewBox='0 0 512 512'><title>Search</title><path d='M464 428L339.92 303.9a160.48 160.48 0 0030.72-94.58C370.64 120.37 298.27 48 209.32 48S48 120.37 48 209.32s72.37 161.32 161.32 161.32a160.48 160.48 0 0094.58-30.72L428 464zM209.32 319.69a110.38 110.38 0 11110.37-110.37 110.5 110.5 0 01-110.37 110.37z'/></svg>";




/***/ }),

/***/ 18022:
/*!****************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/keyboard-808e4e15.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "KEYBOARD_DID_CLOSE": () => (/* binding */ KEYBOARD_DID_CLOSE),
/* harmony export */   "KEYBOARD_DID_OPEN": () => (/* binding */ KEYBOARD_DID_OPEN),
/* harmony export */   "copyVisualViewport": () => (/* binding */ copyVisualViewport),
/* harmony export */   "keyboardDidClose": () => (/* binding */ keyboardDidClose),
/* harmony export */   "keyboardDidOpen": () => (/* binding */ keyboardDidOpen),
/* harmony export */   "keyboardDidResize": () => (/* binding */ keyboardDidResize),
/* harmony export */   "resetKeyboardAssist": () => (/* binding */ resetKeyboardAssist),
/* harmony export */   "setKeyboardClose": () => (/* binding */ setKeyboardClose),
/* harmony export */   "setKeyboardOpen": () => (/* binding */ setKeyboardOpen),
/* harmony export */   "startKeyboardAssist": () => (/* binding */ startKeyboardAssist),
/* harmony export */   "trackViewportChanges": () => (/* binding */ trackViewportChanges)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const KEYBOARD_DID_OPEN = 'ionKeyboardDidShow';
const KEYBOARD_DID_CLOSE = 'ionKeyboardDidHide';
const KEYBOARD_THRESHOLD = 150;
let previousVisualViewport = {};
let currentVisualViewport = {};
let keyboardOpen = false;
/**
 * This is only used for tests
 */
const resetKeyboardAssist = () => {
  previousVisualViewport = {};
  currentVisualViewport = {};
  keyboardOpen = false;
};
const startKeyboardAssist = (win) => {
  startNativeListeners(win);
  if (!win.visualViewport) {
    return;
  }
  currentVisualViewport = copyVisualViewport(win.visualViewport);
  win.visualViewport.onresize = () => {
    trackViewportChanges(win);
    if (keyboardDidOpen() || keyboardDidResize(win)) {
      setKeyboardOpen(win);
    }
    else if (keyboardDidClose(win)) {
      setKeyboardClose(win);
    }
  };
};
/**
 * Listen for events fired by native keyboard plugin
 * in Capacitor/Cordova so devs only need to listen
 * in one place.
 */
const startNativeListeners = (win) => {
  win.addEventListener('keyboardDidShow', ev => setKeyboardOpen(win, ev));
  win.addEventListener('keyboardDidHide', () => setKeyboardClose(win));
};
const setKeyboardOpen = (win, ev) => {
  fireKeyboardOpenEvent(win, ev);
  keyboardOpen = true;
};
const setKeyboardClose = (win) => {
  fireKeyboardCloseEvent(win);
  keyboardOpen = false;
};
/**
 * Returns `true` if the `keyboardOpen` flag is not
 * set, the previous visual viewport width equal the current
 * visual viewport width, and if the scaled difference
 * of the previous visual viewport height minus the current
 * visual viewport height is greater than KEYBOARD_THRESHOLD
 *
 * We need to be able to accommodate users who have zooming
 * enabled in their browser (or have zoomed in manually) which
 * is why we take into account the current visual viewport's
 * scale value.
 */
const keyboardDidOpen = () => {
  const scaledHeightDifference = (previousVisualViewport.height - currentVisualViewport.height) * currentVisualViewport.scale;
  return (!keyboardOpen &&
    previousVisualViewport.width === currentVisualViewport.width &&
    scaledHeightDifference > KEYBOARD_THRESHOLD);
};
/**
 * Returns `true` if the keyboard is open,
 * but the keyboard did not close
 */
const keyboardDidResize = (win) => {
  return keyboardOpen && !keyboardDidClose(win);
};
/**
 * Determine if the keyboard was closed
 * Returns `true` if the `keyboardOpen` flag is set and
 * the current visual viewport height equals the
 * layout viewport height.
 */
const keyboardDidClose = (win) => {
  return keyboardOpen && currentVisualViewport.height === win.innerHeight;
};
/**
 * Dispatch a keyboard open event
 */
const fireKeyboardOpenEvent = (win, nativeEv) => {
  const keyboardHeight = nativeEv ? nativeEv.keyboardHeight : win.innerHeight - currentVisualViewport.height;
  const ev = new CustomEvent(KEYBOARD_DID_OPEN, {
    detail: { keyboardHeight }
  });
  win.dispatchEvent(ev);
};
/**
 * Dispatch a keyboard close event
 */
const fireKeyboardCloseEvent = (win) => {
  const ev = new CustomEvent(KEYBOARD_DID_CLOSE);
  win.dispatchEvent(ev);
};
/**
 * Given a window object, create a copy of
 * the current visual and layout viewport states
 * while also preserving the previous visual and
 * layout viewport states
 */
const trackViewportChanges = (win) => {
  previousVisualViewport = Object.assign({}, currentVisualViewport);
  currentVisualViewport = copyVisualViewport(win.visualViewport);
};
/**
 * Creates a deep copy of the visual viewport
 * at a given state
 */
const copyVisualViewport = (visualViewport) => {
  return {
    width: Math.round(visualViewport.width),
    height: Math.round(visualViewport.height),
    offsetTop: visualViewport.offsetTop,
    offsetLeft: visualViewport.offsetLeft,
    pageTop: visualViewport.pageTop,
    pageLeft: visualViewport.pageLeft,
    scale: visualViewport.scale
  };
};




/***/ }),

/***/ 23966:
/*!***********************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/spinner-configs-163ed7fb.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "S": () => (/* binding */ SPINNERS)
/* harmony export */ });
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const spinners = {
  'bubbles': {
    dur: 1000,
    circles: 9,
    fn: (dur, index, total) => {
      const animationDelay = `${(dur * index / total) - dur}ms`;
      const angle = 2 * Math.PI * index / total;
      return {
        r: 5,
        style: {
          'top': `${9 * Math.sin(angle)}px`,
          'left': `${9 * Math.cos(angle)}px`,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'circles': {
    dur: 1000,
    circles: 8,
    fn: (dur, index, total) => {
      const step = index / total;
      const animationDelay = `${(dur * step) - dur}ms`;
      const angle = 2 * Math.PI * step;
      return {
        r: 5,
        style: {
          'top': `${9 * Math.sin(angle)}px`,
          'left': `${9 * Math.cos(angle)}px`,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'circular': {
    dur: 1400,
    elmDuration: true,
    circles: 1,
    fn: () => {
      return {
        r: 20,
        cx: 48,
        cy: 48,
        fill: 'none',
        viewBox: '24 24 48 48',
        transform: 'translate(0,0)',
        style: {}
      };
    }
  },
  'crescent': {
    dur: 750,
    circles: 1,
    fn: () => {
      return {
        r: 26,
        style: {}
      };
    }
  },
  'dots': {
    dur: 750,
    circles: 3,
    fn: (_, index) => {
      const animationDelay = -(110 * index) + 'ms';
      return {
        r: 6,
        style: {
          'left': `${9 - (9 * index)}px`,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'lines': {
    dur: 1000,
    lines: 8,
    fn: (dur, index, total) => {
      const transform = `rotate(${(360 / total) * index + (index < (total / 2) ? 180 : -180)}deg)`;
      const animationDelay = `${(dur * index / total) - dur}ms`;
      return {
        y1: 14,
        y2: 26,
        style: {
          'transform': transform,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'lines-small': {
    dur: 1000,
    lines: 8,
    fn: (dur, index, total) => {
      const transform = `rotate(${(360 / total) * index + (index < (total / 2) ? 180 : -180)}deg)`;
      const animationDelay = `${(dur * index / total) - dur}ms`;
      return {
        y1: 12,
        y2: 20,
        style: {
          'transform': transform,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'lines-sharp': {
    dur: 1000,
    lines: 12,
    fn: (dur, index, total) => {
      const transform = `rotate(${30 * index + (index < 6 ? 180 : -180)}deg)`;
      const animationDelay = `${(dur * index / total) - dur}ms`;
      return {
        y1: 17,
        y2: 29,
        style: {
          'transform': transform,
          'animation-delay': animationDelay,
        }
      };
    }
  },
  'lines-sharp-small': {
    dur: 1000,
    lines: 12,
    fn: (dur, index, total) => {
      const transform = `rotate(${30 * index + (index < 6 ? 180 : -180)}deg)`;
      const animationDelay = `${(dur * index / total) - dur}ms`;
      return {
        y1: 12,
        y2: 20,
        style: {
          'transform': transform,
          'animation-delay': animationDelay,
        }
      };
    }
  }
};
const SPINNERS = spinners;




/***/ }),

/***/ 24596:
/*!*************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/theme-a24ff1ad.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "c": () => (/* binding */ createColorClasses),
/* harmony export */   "g": () => (/* binding */ getClassMap),
/* harmony export */   "h": () => (/* binding */ hostContext),
/* harmony export */   "o": () => (/* binding */ openURL)
/* harmony export */ });
/* harmony import */ var D_DesarrolloSw_appMobile_CrmMobile_crm_mobile_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 71670);


/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */
const hostContext = (selector, el) => {
  return el.closest(selector) !== null;
};
/**
 * Create the mode and color classes for the component based on the classes passed in
 */


const createColorClasses = (color, cssClassMap) => {
  return typeof color === 'string' && color.length > 0 ? Object.assign({
    'ion-color': true,
    [`ion-color-${color}`]: true
  }, cssClassMap) : cssClassMap;
};

const getClassList = classes => {
  if (classes !== undefined) {
    const array = Array.isArray(classes) ? classes : classes.split(' ');
    return array.filter(c => c != null).map(c => c.trim()).filter(c => c !== '');
  }

  return [];
};

const getClassMap = classes => {
  const map = {};
  getClassList(classes).forEach(c => map[c] = true);
  return map;
};

const SCHEME = /^[a-z][a-z0-9+\-.]*:/;

const openURL = /*#__PURE__*/function () {
  var _ref = (0,D_DesarrolloSw_appMobile_CrmMobile_crm_mobile_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (url, ev, direction, animation) {
    if (url != null && url[0] !== '#' && !SCHEME.test(url)) {
      const router = document.querySelector('ion-router');

      if (router) {
        if (ev != null) {
          ev.preventDefault();
        }

        return router.push(url, direction, animation);
      }
    }

    return false;
  });

  return function openURL(_x, _x2, _x3, _x4) {
    return _ref.apply(this, arguments);
  };
}();



/***/ }),

/***/ 2922:
/*!**********************************************************************************************!*\
  !*** ./src/app/components/server-notification/server-notification.component.scss?ngResource ***!
  \**********************************************************************************************/
/***/ ((module) => {

module.exports = "ion-icon {\n  font-size: 25px;\n  padding-right: 10px;\n}\n\n.titulo {\n  background-color: #5b5b61;\n  color: #fff;\n  padding-top: 8px;\n  padding-bottom: 8px;\n}\n\n.contenido {\n  border: black;\n  display: block;\n  max-height: 80px;\n  overflow-y: auto;\n  width: 100%;\n}\n\n.contenidoPopUp {\n  border: black;\n  display: block;\n  max-height: 80%;\n  overflow-y: auto;\n  width: 100%;\n}\n\n.green-row {\n  background-color: #b7d8b7 !important;\n}\n\n.red-row {\n  background-color: #e2bcbc !important;\n}\n\n.yellow-row {\n  background-color: #eeee8e !important;\n}\n\nion-modal {\n  --height: 90%;\n  --border-radius: 16px;\n  --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\n}\n\nion-modal::part(backdrop) {\n  background: #d1d5db;\n  opacity: 1;\n}\n\nion-modal ion-toolbar {\n  --background: rgb(14 116 144);\n  --color: white;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNlcnZlci1ub3RpZmljYXRpb24uY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0E7RUFDSSxlQUFBO0VBQ0EsbUJBQUE7QUFBSjs7QUFFQTtFQUNJLHlCQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFDSjs7QUFFQTtFQUNJLGFBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7QUFDSjs7QUFDQTtFQUNJLGFBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtBQUVKOztBQUNBO0VBQ0ksb0NBQUE7QUFFSjs7QUFDQTtFQUNJLG9DQUFBO0FBRUo7O0FBQ0E7RUFDSSxvQ0FBQTtBQUVKOztBQUFBO0VBQ0ksYUFBQTtFQUNBLHFCQUFBO0VBQ0EsZ0ZBQUE7QUFHSjs7QUFBRztFQUNDLG1CQUFBO0VBQ0EsVUFBQTtBQUdKOztBQUFHO0VBQ0MsNkJBQUE7RUFDQSxjQUFBO0FBR0oiLCJmaWxlIjoic2VydmVyLW5vdGlmaWNhdGlvbi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxyXG5pb24taWNvbntcclxuICAgIGZvbnQtc2l6ZTogMjVweDtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDEwcHg7XHJcbn1cclxuLnRpdHVsbyB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoOTEsIDkxLCA5Nyk7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICAgIHBhZGRpbmctdG9wOiA4cHg7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogOHB4O1xyXG59XHJcblxyXG4uY29udGVuaWRvIHtcclxuICAgIGJvcmRlcjogYmxhY2s7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxuICAgIG1heC1oZWlnaHQ6IDgwcHg7XHJcbiAgICBvdmVyZmxvdy15OiBhdXRvO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbn1cclxuLmNvbnRlbmlkb1BvcFVwIHtcclxuICAgIGJvcmRlcjogYmxhY2s7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxuICAgIG1heC1oZWlnaHQ6IDgwJTtcclxuICAgIG92ZXJmbG93LXk6IGF1dG87XHJcbiAgICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmdyZWVuLXJvdyB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMTgzLCAyMTYsIDE4MykgIWltcG9ydGFudDtcclxufVxyXG5cclxuLnJlZC1yb3cge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiKDIyNiwgMTg4LCAxODgpICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbi55ZWxsb3ctcm93IHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYigyMzgsIDIzOCwgMTQyKSAhaW1wb3J0YW50O1xyXG59XHJcbmlvbi1tb2RhbCB7XHJcbiAgICAtLWhlaWdodDogOTAlO1xyXG4gICAgLS1ib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gICAgLS1ib3gtc2hhZG93OiAwIDEwcHggMTVweCAtM3B4IHJnYigwIDAgMCAvIDAuMSksIDAgNHB4IDZweCAtNHB4IHJnYigwIDAgMCAvIDAuMSk7XHJcbiAgIH1cclxuICAgXHJcbiAgIGlvbi1tb2RhbDo6cGFydChiYWNrZHJvcCkge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyMDksIDIxMywgMjE5KTtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgIH1cclxuICAgXHJcbiAgIGlvbi1tb2RhbCBpb24tdG9vbGJhciB7XHJcbiAgICAtLWJhY2tncm91bmQ6IHJnYigxNCAxMTYgMTQ0KTtcclxuICAgIC0tY29sb3I6IHdoaXRlO1xyXG4gICB9XHJcbiJdfQ== */";

/***/ }),

/***/ 23872:
/*!************************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra.page.scss?ngResource ***!
  \************************************************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJlbS1mYWN0dXJhLXJlc2VydmEtY29tcHJhLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 7722:
/*!**********************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra.page.scss?ngResource ***!
  \**********************************************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJlbnRyYWRhLW1lcmNhbmNpYS1jb21wcmEucGFnZS5zY3NzIn0= */";

/***/ }),

/***/ 92901:
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em.page.scss?ngResource ***!
  \****************************************************************************************************/
/***/ ((module) => {

module.exports = ".wrap {\n  text-wrap: wrap;\n}\n\nion-radio {\n  width: 30px;\n  height: 30px;\n}\n\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\n\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\n\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\n\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImVzY29nZXItdGlwby1lbS5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxlQUFBO0FBQ0Y7O0FBQ0E7RUFDSSxXQUFBO0VBQ0EsWUFBQTtBQUVKOztBQUNFO0VBQ0Usa0JBQUE7RUFDQSxzQkFBQTtBQUVKOztBQUNFO0VBQ0UsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtBQUVKOztBQUNFO0VBQ0UsbUJBQUE7RUFDQSx5QkFBQTtBQUVKOztBQUNFO0VBQ0UsVUFBQTtFQUNBLFlBQUE7RUFFQSw2QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFFQSx3QkFBQTtBQUFKIiwiZmlsZSI6ImVzY29nZXItdGlwby1lbS5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIud3JhcCB7XHJcbiAgdGV4dC13cmFwOiB3cmFwO1xyXG59XHJcbmlvbi1yYWRpbyB7XHJcbiAgICB3aWR0aDogMzBweDtcclxuICAgIGhlaWdodDogMzBweDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvOjpwYXJ0KGNvbnRhaW5lcikge1xyXG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gICAgYm9yZGVyOiAycHggc29saWQgI2RkZDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvOjpwYXJ0KG1hcmspIHtcclxuICAgIGJhY2tncm91bmQ6IG5vbmU7XHJcbiAgICB0cmFuc2l0aW9uOiBub25lO1xyXG4gICAgdHJhbnNmb3JtOiBub25lO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQoY29udGFpbmVyKSB7XHJcbiAgICBiYWNrZ3JvdW5kOiAjNjgxNWVjO1xyXG4gICAgYm9yZGVyLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQobWFyaykge1xyXG4gICAgd2lkdGg6IDZweDtcclxuICAgIGhlaWdodDogMTBweDtcclxuICBcclxuICAgIGJvcmRlci13aWR0aDogMHB4IDJweCAycHggMHB4O1xyXG4gICAgYm9yZGVyLXN0eWxlOiBzb2xpZDtcclxuICAgIGJvcmRlci1jb2xvcjogI2ZmZjtcclxuICBcclxuICAgIHRyYW5zZm9ybTogcm90YXRlKDQ1ZGVnKTtcclxuICB9Il19 */";

/***/ }),

/***/ 94577:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo.page.scss?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module) => {

module.exports = ".entradaResumen {\n  font-size: 10px;\n}\n\n.entradaResumen td {\n  padding-left: 5px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxpc3RhZG8tZW0tcG9yLWFydGljdWxvLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7QUFDSjs7QUFDQTtFQUNJLGlCQUFBO0FBRUoiLCJmaWxlIjoibGlzdGFkby1lbS1wb3ItYXJ0aWN1bG8ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmVudHJhZGFSZXN1bWVue1xyXG4gICAgZm9udC1zaXplOiAxMHB4O1xyXG59XHJcbi5lbnRyYWRhUmVzdW1lbiB0ZHtcclxuICAgIHBhZGRpbmctbGVmdDogNXB4O1xyXG59Il19 */";

/***/ }),

/***/ 97272:
/*!***************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em/listado-em.page.scss?ngResource ***!
  \***************************************************************************************/
/***/ ((module) => {

module.exports = ".entradaResumen {\n  font-size: 10px;\n}\n\n.entradaResumen td {\n  padding-left: 5px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxpc3RhZG8tZW0ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZUFBQTtBQUNKOztBQUNBO0VBQ0ksaUJBQUE7QUFFSiIsImZpbGUiOiJsaXN0YWRvLWVtLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5lbnRyYWRhUmVzdW1lbntcclxuICAgIGZvbnQtc2l6ZTogMTBweDtcclxufVxyXG4uZW50cmFkYVJlc3VtZW4gdGR7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDVweDtcclxufSJdfQ== */";

/***/ }),

/***/ 42511:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/tipo-em/tipo-em.page.scss?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

module.exports = "ion-radio {\n  width: 30px;\n  height: 30px;\n}\n\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\n\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\n\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\n\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInRpcG8tZW0ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksV0FBQTtFQUNBLFlBQUE7QUFDSjs7QUFFRTtFQUNFLGtCQUFBO0VBQ0Esc0JBQUE7QUFDSjs7QUFFRTtFQUNFLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFDSjs7QUFFRTtFQUNFLG1CQUFBO0VBQ0EseUJBQUE7QUFDSjs7QUFFRTtFQUNFLFVBQUE7RUFDQSxZQUFBO0VBRUEsNkJBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBRUEsd0JBQUE7QUFESiIsImZpbGUiOiJ0aXBvLWVtLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImlvbi1yYWRpbyB7XHJcbiAgICB3aWR0aDogMzBweDtcclxuICAgIGhlaWdodDogMzBweDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvOjpwYXJ0KGNvbnRhaW5lcikge1xyXG4gICAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gICAgYm9yZGVyOiAycHggc29saWQgI2RkZDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvOjpwYXJ0KG1hcmspIHtcclxuICAgIGJhY2tncm91bmQ6IG5vbmU7XHJcbiAgICB0cmFuc2l0aW9uOiBub25lO1xyXG4gICAgdHJhbnNmb3JtOiBub25lO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQoY29udGFpbmVyKSB7XHJcbiAgICBiYWNrZ3JvdW5kOiAjNjgxNWVjO1xyXG4gICAgYm9yZGVyLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICB9XHJcbiAgXHJcbiAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQobWFyaykge1xyXG4gICAgd2lkdGg6IDZweDtcclxuICAgIGhlaWdodDogMTBweDtcclxuICBcclxuICAgIGJvcmRlci13aWR0aDogMHB4IDJweCAycHggMHB4O1xyXG4gICAgYm9yZGVyLXN0eWxlOiBzb2xpZDtcclxuICAgIGJvcmRlci1jb2xvcjogI2ZmZjtcclxuICBcclxuICAgIHRyYW5zZm9ybTogcm90YXRlKDQ1ZGVnKTtcclxuICB9Il19 */";

/***/ }),

/***/ 22543:
/*!*****************************************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje.page.scss?ngResource ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJtb3Zlci1hcnRpY3Vsby1kZS1wZXNhamUucGFnZS5zY3NzIn0= */";

/***/ }),

/***/ 77230:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/picking-produccion.page.scss?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = ".titulo {\n  padding-left: 15px;\n  font-size: 20px;\n  font-weight: bold;\n}\n\n.leyenda {\n  font-size: 12px;\n  color: #004cff;\n}\n\n.tablaResumen {\n  padding-top: 10px;\n  padding-bottom: 10px;\n  text-align: center;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen caption {\n  font-weight: bold;\n  font-size: 12px;\n  color: #313131;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n  background-color: #313131;\n  color: #fff;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBpY2tpbmctcHJvZHVjY2lvbi5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtBQUdKOztBQURBO0VBQ0ksaUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0FBSUo7O0FBRkE7RUFDSSxpQkFBQTtFQUNBLGVBQUE7RUFDQSxjQUFBO0FBS0o7O0FBRkE7RUFDSSxlQUFBO0VBQ0EsNkJBQUE7QUFLSjs7QUFIQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQU1KOztBQUhBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0VBQ0EseUJBQUE7RUFDQSxXQUFBO0FBTUo7O0FBSkE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFPSiIsImZpbGUiOiJwaWNraW5nLXByb2R1Y2Npb24ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnRpdHVsb3tcclxuICAgIHBhZGRpbmctbGVmdDogMTVweDtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG59XHJcbi5sZXllbmRhe1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgY29sb3I6IHJnYigwLCA3NiwgMjU1KTtcclxufVxyXG4udGFibGFSZXN1bWVue1xyXG4gICAgcGFkZGluZy10b3A6MTBweDtcclxuICAgIHBhZGRpbmctYm90dG9tOjEwcHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuLnRhYmxhUmVzdW1lbiB0YWJsZXtcclxuICAgIHBhZGRpbmctdG9wOiAyMHB4O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxuICAgIGJvcmRlci1yaWdodDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4udGFibGFSZXN1bWVuIGNhcHRpb257XHJcbiAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgIGNvbG9yOiByZ2IoNDksIDQ5LCA0OSk7XHJcbn1cclxuXHJcbi50YWJsYVJlc3VtZW4gdGhlYWR7XHJcbiAgICBmb250LXNpemU6IDEwcHg7XHJcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG59XHJcbi50YWJsYVJlc3VtZW4gdHJ7XHJcbiAgICBmb250LXNpemU6IDEwcHg7XHJcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG59XHJcblxyXG4udGFibGFSZXN1bWVuIHRoe1xyXG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XHJcbiAgICBib3JkZXItbGVmdDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYig0OSwgNDksIDQ5KTtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG59XHJcbi50YWJsYVJlc3VtZW4gdGR7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDVweDtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcclxuICAgIGJvcmRlci1sZWZ0OiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG59XHJcbiJdfQ== */";

/***/ }),

/***/ 82438:
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo.page.scss?ngResource ***!
  \**************************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJycHQtcGFnb3MtZWZlY3Rpdm8ucGFnZS5zY3NzIn0= */";

/***/ }),

/***/ 52986:
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/contenedor-ficheros/contenedor-ficheros.page.scss?ngResource ***!
  \****************************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJjb250ZW5lZG9yLWZpY2hlcm9zLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 80612:
/*!******************************************************************!*\
  !*** ./src/app/pages/vmf/ficheros/ficheros.page.scss?ngResource ***!
  \******************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJmaWNoZXJvcy5wYWdlLnNjc3MifQ== */";

/***/ }),

/***/ 88191:
/*!***********************************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/analisis-pre-visita/analisis-pre-visita.page.scss?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhbmFsaXNpcy1wcmUtdmlzaXRhLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 47598:
/*!*************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-pedidos/rpt-pedidos.page.scss?ngResource ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = "ion-item-divider {\n  --background: #0c1548;\n  /* Fondo verde */\n  color: white;\n  /* Texto blanco */\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJwdC1wZWRpZG9zLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHFCQUFBO0VBQXVCLGdCQUFBO0VBQ3ZCLFlBQUE7RUFBYyxpQkFBQTtBQUdsQiIsImZpbGUiOiJycHQtcGVkaWRvcy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpb24taXRlbS1kaXZpZGVyIHtcclxuICAgIC0tYmFja2dyb3VuZDogIzBjMTU0ODsgLyogRm9uZG8gdmVyZGUgKi9cclxuICAgIGNvbG9yOiB3aGl0ZTsgLyogVGV4dG8gYmxhbmNvICovXHJcbn0iXX0= */";

/***/ }),

/***/ 24188:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-productos/rpt-productos.page.scss?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJycHQtcHJvZHVjdG9zLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 54238:
/*!*************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-visitas/rpt-visitas.page.scss?ngResource ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJycHQtdmlzaXRhcy5wYWdlLnNjc3MifQ== */";

/***/ }),

/***/ 80725:
/*!**************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/vmf-reportes.page.scss?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = "@charset \"UTF-8\";\nion-button {\n  --background: #0c1548;\n  /* Cambia el color de fondo del botón */\n  --ion-color-base: #ffffff;\n  /* Cambia el color del texto del botón */\n  --border-radius: 12px;\n}\n.wrap {\n  text-wrap: wrap;\n}\nion-radio {\n  width: 30px;\n  height: 30px;\n}\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInZtZi1yZXBvcnRlcy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCO0VBQ0UscUJBQUE7RUFBdUIsdUNBQUE7RUFDdkIseUJBQUE7RUFBMkIsd0NBQUE7RUFDM0IscUJBQUE7QUFJRjtBQUZBO0VBQ0ksZUFBQTtBQUtKO0FBSEU7RUFDSSxXQUFBO0VBQ0EsWUFBQTtBQU1OO0FBSEk7RUFDRSxrQkFBQTtFQUNBLHNCQUFBO0FBTU47QUFISTtFQUNFLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFNTjtBQUhJO0VBQ0UsbUJBQUE7RUFDQSx5QkFBQTtBQU1OO0FBSEk7RUFDRSxVQUFBO0VBQ0EsWUFBQTtFQUVBLDZCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUVBLHdCQUFBO0FBSU4iLCJmaWxlIjoidm1mLXJlcG9ydGVzLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImlvbi1idXR0b257XHJcbiAgLS1iYWNrZ3JvdW5kOiAjMGMxNTQ4OyAvKiBDYW1iaWEgZWwgY29sb3IgZGUgZm9uZG8gZGVsIGJvdMOzbiAqL1xyXG4gIC0taW9uLWNvbG9yLWJhc2U6ICNmZmZmZmY7IC8qIENhbWJpYSBlbCBjb2xvciBkZWwgdGV4dG8gZGVsIGJvdMOzbiAqL1xyXG4gIC0tYm9yZGVyLXJhZGl1czogMTJweDtcclxufVxyXG4ud3JhcCB7XHJcbiAgICB0ZXh0LXdyYXA6IHdyYXA7XHJcbiAgfVxyXG4gIGlvbi1yYWRpbyB7XHJcbiAgICAgIHdpZHRoOiAzMHB4O1xyXG4gICAgICBoZWlnaHQ6IDMwcHg7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIGlvbi1yYWRpbzo6cGFydChjb250YWluZXIpIHtcclxuICAgICAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gICAgICBib3JkZXI6IDJweCBzb2xpZCAjZGRkO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBpb24tcmFkaW86OnBhcnQobWFyaykge1xyXG4gICAgICBiYWNrZ3JvdW5kOiBub25lO1xyXG4gICAgICB0cmFuc2l0aW9uOiBub25lO1xyXG4gICAgICB0cmFuc2Zvcm06IG5vbmU7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIGlvbi1yYWRpby5yYWRpby1jaGVja2VkOjpwYXJ0KGNvbnRhaW5lcikge1xyXG4gICAgICBiYWNrZ3JvdW5kOiAjNjgxNWVjO1xyXG4gICAgICBib3JkZXItY29sb3I6IHRyYW5zcGFyZW50O1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBpb24tcmFkaW8ucmFkaW8tY2hlY2tlZDo6cGFydChtYXJrKSB7XHJcbiAgICAgIHdpZHRoOiA2cHg7XHJcbiAgICAgIGhlaWdodDogMTBweDtcclxuICAgIFxyXG4gICAgICBib3JkZXItd2lkdGg6IDBweCAycHggMnB4IDBweDtcclxuICAgICAgYm9yZGVyLXN0eWxlOiBzb2xpZDtcclxuICAgICAgYm9yZGVyLWNvbG9yOiAjZmZmO1xyXG4gICAgXHJcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlKDQ1ZGVnKTtcclxuICAgIH0iXX0= */";

/***/ }),

/***/ 94710:
/*!************************************************!*\
  !*** ./src/app/tabs/tabs.page.scss?ngResource ***!
  \************************************************/
/***/ ((module) => {

module.exports = "ion-tab-bar {\n  position: relative;\n  border-top-left-radius: 20px;\n  /* Sin redondeo en la esquina superior izquierda */\n  border-top-right-radius: 20px;\n  /* Sin redondeo en la esquina superior derecha */\n  border-bottom-left-radius: 0;\n  /* Radio de esquina inferior izquierda */\n  border-bottom-right-radius: 0;\n  /* Radio de esquina inferior derecha */\n  box-shadow: 2px 2px 5px #999999;\n  width: 100%;\n  height: 50px;\n  margin: 0 auto;\n  bottom: 0px;\n}\n\nion-tab-bar, ion-tab-button {\n  background-color: #fafafaff;\n}\n\nion-icon {\n  height: 30px;\n  width: 30px;\n}\n\n.selected {\n  color: #1b7ffcff;\n}\n\n.unselected {\n  color: #545454;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInRhYnMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksa0JBQUE7RUFDQSw0QkFBQTtFQUE4QixrREFBQTtFQUM5Qiw2QkFBQTtFQUErQixnREFBQTtFQUMvQiw0QkFBQTtFQUE4Qix3Q0FBQTtFQUM5Qiw2QkFBQTtFQUErQixzQ0FBQTtFQUMvQiwrQkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsY0FBQTtFQUNBLFdBQUE7QUFLSjs7QUFIQTtFQUNJLDJCQUFBO0FBTUo7O0FBSkE7RUFDSSxZQUFBO0VBQ0EsV0FBQTtBQU9KOztBQUxBO0VBQ0ksZ0JBQUE7QUFRSjs7QUFOQTtFQUNJLGNBQUE7QUFTSiIsImZpbGUiOiJ0YWJzLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImlvbi10YWItYmFyIHtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6IDIwcHg7IC8qIFNpbiByZWRvbmRlbyBlbiBsYSBlc3F1aW5hIHN1cGVyaW9yIGl6cXVpZXJkYSAqL1xyXG4gICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6IDIwcHg7IC8qIFNpbiByZWRvbmRlbyBlbiBsYSBlc3F1aW5hIHN1cGVyaW9yIGRlcmVjaGEgKi9cclxuICAgIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6IDA7IC8qIFJhZGlvIGRlIGVzcXVpbmEgaW5mZXJpb3IgaXpxdWllcmRhICovXHJcbiAgICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMDsgLyogUmFkaW8gZGUgZXNxdWluYSBpbmZlcmlvciBkZXJlY2hhICovXHJcbiAgICBib3gtc2hhZG93OiAycHggMnB4IDVweCAjOTk5OTk5O1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDUwcHg7XHJcbiAgICBtYXJnaW46IDAgYXV0bztcclxuICAgIGJvdHRvbTogMHB4O1xyXG59XHJcbmlvbi10YWItYmFyLCBpb24tdGFiLWJ1dHRvbntcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmYWZhZmFmZjtcclxufVxyXG5pb24taWNvbntcclxuICAgIGhlaWdodDogMzBweDtcclxuICAgIHdpZHRoOiAzMHB4O1xyXG59XHJcbi5zZWxlY3RlZHtcclxuICAgIGNvbG9yOiAjMWI3ZmZjZmY7XHJcbn1cclxuLnVuc2VsZWN0ZWR7XHJcbiAgICBjb2xvcjogIzU0NTQ1NDtcclxufSAgIFxyXG4iXX0= */";

/***/ }),

/***/ 13640:
/*!**********************************************************************************************!*\
  !*** ./src/app/components/server-notification/server-notification.component.html?ngResource ***!
  \**********************************************************************************************/
/***/ ((module) => {

module.exports = "<div *ngIf=\"this.serverMessages && this.serverMessages.length>0\" style=\"padding-bottom: 20px; width: 100%;\">\n  <div class=\"titulo\">\n    <table width=\"100%\">\n      <tr>\n        <td>Detalle del procesamiento en el servidor</td>\n        <td>\n          <ion-icon name=\"resize\" (click)=\"verDetalle()\"></ion-icon>\n        </td>\n      </tr>\n    </table>\n    <span></span>\n  </div>\n  <div #tbodyElement class=\"contenido\">\n    <div *ngFor=\"let o of this.serverMessages\" [ngClass]=\"getRowClass(o.tipo)\" style=\"padding: 5px;text-align: left; border-bottom: solid 1px rgb(214, 211, 211)\">\n        {{o.message}}\n    </div>\n  </div>\n</div>\n<ion-modal [isOpen]=\"mostrarDetalle\">\n  <ng-template>\n    <ion-content>\n      <ion-toolbar>\n        <ion-title>Detalle</ion-title>\n        <ion-buttons slot=\"end\">\n          <ion-button color=\"light\" (click)=\"closeModal()\">Cerrar</ion-button>\n        </ion-buttons>\n      </ion-toolbar>\n      <div class=\"titulo\" style=\"padding-left: 10px\">Info del Servidor:</div>\n      <div class=\"contenidoPopUp\">\n        <div *ngFor=\"let o of this.serverMessages\">\n          <div style=\"padding-left: 10px; font-size: 12px;\"><b>{{o.fecha}}:</b></div>\n          <div [ngClass]=\"getRowClass(o.tipo)\" style=\"padding-left: 10px; border-bottom: solid 1px rgb(214, 211, 211)\">{{o.message}}</div>\n        </div>\n      </div>  \n    </ion-content>\n  </ng-template>\n</ion-modal>\n";

/***/ }),

/***/ 53195:
/*!************************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra.page.html?ngResource ***!
  \************************************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-escoger-doc-origen tipo=\"Factura de Reserva\"></app-escoger-doc-origen>\r\n</ion-content>";

/***/ }),

/***/ 11497:
/*!**********************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra.page.html?ngResource ***!
  \**********************************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-escoger-doc-origen tipo=\"Pedido de Compra\"></app-escoger-doc-origen>\r\n</ion-content>\r\n";

/***/ }),

/***/ 93929:
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em.page.html?ngResource ***!
  \****************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-radio-group [(ngModel)]=\"tipoEm\">\r\n    <ion-list-header>\r\n      <ion-label>\r\n        Seleccione el tipo de entrada de mercancía \r\n      </ion-label>\r\n    </ion-list-header>\r\n    <ion-item>\r\n      <ion-label class=\"wrap\">\r\n        Por Pedido Compra (Nacional)\r\n      </ion-label>\r\n      <ion-radio value=\"pedidoCompra\"></ion-radio>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label class=\"wrap\">\r\n        Por Factura de reserva de Compra (Importaciones)\r\n      </ion-label>\r\n      <ion-radio value=\"facturaReservaCompra\"></ion-radio>\r\n    </ion-item>\r\n  </ion-radio-group>\r\n  <ion-button *ngIf=\"tipoEm\" expand=\"block\" (click)=\"ir()\">Ir</ion-button>\r\n</ion-content>\r\n";

/***/ }),

/***/ 57532:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo.page.html?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-loading [show]=\"cargandoArticulos\" text=\"Cargando Articulos ...\"></app-loading>\r\n  <app-search-combo \r\n    #searchArticulo   \r\n    *ngIf=\"this.articulos.length>0\"  \r\n    [data]=\"articulos\" \r\n    (selectedItemChange)=\"onArticuloSelected($event, searchArticulo)\"\r\n    label=\"Articulo con stock\"></app-search-combo>\r\n  <app-loading [show]=\"cargandoLotes\" text=\"Cargando Lotes ...\"></app-loading>\r\n  <div *ngIf=\"this.lotes.length>0\">\r\n    <ion-item-divider>Lotes:</ion-item-divider>\r\n    <ion-accordion-group #acQREM>\r\n      <ion-accordion *ngFor=\"let l of this.lotes\" [value]=\"l.Lote\">\r\n        <ion-item slot=\"header\" color=\"light\">\r\n          <div class=\"entradaResumen\" >\r\n            <table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n              <thead>\r\n                <th *ngIf=\"!l.EsPT\">Fabricante</th>\r\n                <th *ngIf=\"l.EsPT\">Titular</th>\r\n                <th>Lote</th>\r\n                <th *ngIf=\"!l.EsPT\">F. Ingreso</th>\r\n                <th align=\"center\" *ngIf=\"!l.EsPT\">Cant.</th>\r\n                <th align=\"center\" *ngIf=\"l.EsPT\">Cant. Por Caja</th>\r\n              </thead>\r\n              <tbody>\r\n                <tr>\r\n                  <td *ngIf=\"!l.EsPT\">{{l.Fabricante}}</td>\r\n                  <td *ngIf=\"l.EsPT\">{{l.Cliente}}</td>\r\n                  <td width=\"100\">{{l.Lote}}</td>\r\n                  <td width=\"60\" *ngIf=\"!l.EsPT\">{{l.FechaIngreso}}</td>\r\n                  <td *ngIf=\"!l.EsPT\">{{l.Cantidad}}</td>\r\n                  <td *ngIf=\"l.EsPT\">{{l.CantidadPT}}</td>\r\n                </tr>\r\n              </tbody>\r\n            </table>\r\n          </div>\r\n        </ion-item>\r\n        <div slot=\"content\">\r\n          <table align=\"center\">\r\n            <tr>\r\n              <td>\r\n                <app-print-qr-em [data]=\"l\"></app-print-qr-em>\r\n              </td>\r\n            </tr>\r\n          </table>\r\n        </div>  \r\n      </ion-accordion>\r\n    </ion-accordion-group>\r\n  </div>\r\n</ion-content>\r\n";

/***/ }),

/***/ 6090:
/*!***************************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/listado-em/listado-em.page.html?ngResource ***!
  \***************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-loading [show]=\"cargandoProveedores\" text=\"Cargando Entradas ...\"></app-loading>\r\n  <app-search-combo [data]=\"proveedores\" *ngIf=\"this.proveedores.length>0\" #searchProveedores (selectedItemChange)=\"onProveedorSelected($event, searchProveedores)\" label=\"Proveedor\"></app-search-combo>\r\n  <app-loading [show]=\"cargandoEM\" text=\"Cargando Entradas ...\"></app-loading>\r\n  <div *ngIf=\"this.entradas.length>0\">\r\n    <ion-item-divider>Entradas de Mercancía:</ion-item-divider>\r\n    <ion-accordion-group #acQREM>\r\n      <ion-accordion *ngFor=\"let entrada of this.entradas\" [value]=\"entrada.Lote\">\r\n        <ion-item slot=\"header\" color=\"light\">\r\n          <div class=\"entradaResumen\" >\r\n            <table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n              <thead>\r\n                <th>Articulo</th>\r\n                <th>F. Ingreso</th>\r\n                <th align=\"center\">Cant.</th>\r\n                <th>Lote</th>\r\n              </thead>\r\n              <tbody>\r\n                <tr>\r\n                  <td>{{entrada.Articulo}}</td>\r\n                  <td width=\"60\">{{entrada.FechaIngreso}}</td>\r\n                  <td>{{entrada.Cantidad}}</td>\r\n                  <td width=\"100\">{{entrada.Lote}}</td>\r\n                </tr>\r\n              </tbody>\r\n            </table>\r\n          </div>\r\n        </ion-item>\r\n        <div slot=\"content\">\r\n          <table align=\"center\">\r\n            <tr>\r\n              <td>\r\n                <app-print-qr-em [data]=\"entrada\"></app-print-qr-em>\r\n              </td>\r\n            </tr>\r\n          </table>\r\n          \r\n        </div>  \r\n      </ion-accordion>\r\n    </ion-accordion-group>\r\n  </div>\r\n</ion-content>\r\n";

/***/ }),

/***/ 37545:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/bodega/ImprimirQR_EM/tipo-em/tipo-em.page.html?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-radio-group [(ngModel)]=\"tipoEm\">\r\n    <ion-list-header>\r\n      <ion-label>\r\n        Seleccione el tipo de entrada de mercancía para imprimir el QR\r\n      </ion-label>\r\n    </ion-list-header>\r\n    <ion-item>\r\n      <ion-label>Por Proveedor</ion-label>\r\n      <ion-radio value=\"porProveedor\"></ion-radio>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label>Por Articulo con stock</ion-label>\r\n      <ion-radio value=\"porArticulo\"></ion-radio>\r\n    </ion-item>\r\n  </ion-radio-group>\r\n  <ion-button *ngIf=\"tipoEm\" expand=\"block\" (click)=\"ir()\">Ir</ion-button>\r\n</ion-content>\r\n";

/***/ }),

/***/ 16957:
/*!*****************************************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje.page.html?ngResource ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <app-read-qr label=\"Lote de Materia Prima en pesaje\"  tipo=\"lote\" \n    (valorChange)=\"loteArticuloChange($event)\" (valorClear)=\"clearLote()\"></app-read-qr>\n  <app-loading [show]=\"cargandoInfoLote\" text=\"Cargando Info de lote ...\"></app-loading>  \n  <ion-list *ngIf=\"ms.detalleLote && ms.detalleLote.CodArticulo\">\n    <ion-item-divider color=\"primary\">Info del Lote:</ion-item-divider>\n    <ion-item>\n      <ion-label>Cod. Articulo</ion-label>\n      <ion-note slot=\"end\">{{ms.detalleLote.CodArticulo}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Articulo</ion-label>\n      <ion-note slot=\"end\">{{ms.detalleLote.Articulo}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Lote</ion-label>\n      <ion-note slot=\"end\">{{ms.detalleLote.Lote}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Ubicación Pesaje</ion-label>\n      <ion-note slot=\"end\">{{ms.detalleLote.UbicacionPesaje}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Cantidad en Pesaje</ion-label>\n      <ion-note slot=\"end\">{{ms.detalleLote.Cantidad}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label class=\"ion-text-wrap\">Ubicación Original en MAT del Bulto</ion-label>\n      <ion-note slot=\"end\">{{ms.detalleLote.UbicacionMATOriginal}}</ion-note>\n    </ion-item>\n    <!-- Bodega Destino -->\n    <ion-radio-group [(ngModel)]=\"ms.codBodegaDestino\">\n      <ion-list-header>\n        <ion-label>Ubicación Destino</ion-label>\n      </ion-list-header>\n      <app-read-qr \n        #rqr\n        label=\"Ubicación Destino\" \n        tipo=\"ubicacion\" \n        [(valor)]=\"ms.UbicacionMatDestino\" \n        (onError)=\"onReadQrError($event)\">\n      </app-read-qr>\n    </ion-radio-group>\n    <!--transferir-->\n    <ion-button expand=\"block\" *ngIf=\"!transfiriendo\" (click)=\"transferir()\">Transferir</ion-button>\n    <ion-button expand=\"block\"  disabled *ngIf=\"transfiriendo\">\n      <ion-spinner  name=\"crescent\"></ion-spinner> Transfiriendo...\n    </ion-button>\n  </ion-list>\n  <app-server-notification [(clear)]=\"borrarLogServer\" (onClear)=\"onClearServeNotification()\" (onClientIdSetted)=\"setClientId($event)\"></app-server-notification>\n</ion-content>\n";

/***/ }),

/***/ 71723:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/picking-produccion.page.html?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n    <table align=\"right\">\r\n        <tr>\r\n            <td class=\"leyenda\"><b>ST:</b> Solicitudes de Transferencia</td>\r\n        </tr>\r\n        <tr>\r\n            <td class=\"leyenda\"><b>OF:</b> Orden de Fabricación</td>\r\n        </tr>\r\n    </table>\r\n    <br>\r\n    <div class=\"titulo\">\r\n        Filtrar Por:\r\n    </div>\r\n    <ion-item>\r\n        <ion-label position=\"stacked\">Num Orden Fabricación</ion-label>\r\n        <ion-input type=\"number\" [(ngModel)]=\"filtro.docNumOF\" placeholder=\"Ej. 30018566\"></ion-input>\r\n    </ion-item>\r\n    <ion-item>\r\n        <ion-label position=\"stacked\">Artículo a Fabricar</ion-label>\r\n        <ion-input [(ngModel)]=\"filtro.articulo\" placeholder=\"Ej. Neuroyecta\"></ion-input>\r\n    </ion-item>\r\n    <ion-button expand=\"block\" *ngIf=\"!procesando\" (click)=\"getSt_OfLiberadas()\">\r\n        Traer ST de OF liberadas\r\n    </ion-button>\r\n    <ion-button expand=\"block\"  disabled *ngIf=\"procesando\">\r\n      <ion-spinner  name=\"crescent\"></ion-spinner> Procesando ...\r\n    </ion-button>\r\n    <ion-item *ngIf=\"this.numSts>0\">\r\n        <b>{{this.numSts}}</b> &nbsp;Solicitudes Encontradas\r\n    </ion-item>\r\n    <ion-accordion-group *ngIf=\"this.numSts>0\">\r\n        <ion-accordion *ngFor=\"let st of this.sts\" [value]=\"st.NumST\">\r\n            <ion-item slot=\"header\">\r\n                <ion-label>\r\n                  <h3 style=\"text-wrap: wrap;\">{{st.Articulo}}</h3>\r\n                  <p>Cant. Planif.: {{st.CantidadPlanificada}} {{st.UnidadMedida}}</p>\r\n                  <p>Num OF.: {{st.NumOF}} Num ST.: {{st.NumST}} </p>\r\n                  <p>Fecha Inicio.: {{st.FechaInicioOf}}</p>\r\n                </ion-label>\r\n            </ion-item>\r\n            <div slot=\"content\" class=\"tablaResumen\">\r\n                <table align=\"center\">\r\n                    <caption>Componentes Pendientes de Transferir</caption>\r\n                    <thead>\r\n                        <th>Cod</th>\r\n                        <th>Componente</th>\r\n                        <th>Cant</th>\r\n                    </thead>\r\n                    <tbody>\r\n                        <tr *ngFor=\"let c of st.Componentes\">\r\n                            <td>{{c.CodArticulo}}</td>\r\n                            <td>{{c.Articulo}}</td>\r\n                            <td>{{c.Cantidad}} {{c.UnidadMedida}}</td>\r\n                        </tr>\r\n                    </tbody>\r\n                </table>\r\n                <ion-button fill=\"outline\" *ngIf=\"!procesando\" (click)=\"procesarPicking(st)\">\r\n                    <ion-icon slot=\"start\" name=\"cart-outline\"></ion-icon>\r\n                    Procesar Picking\r\n                </ion-button>\r\n            </div>\r\n        </ion-accordion>\r\n    </ion-accordion-group>\r\n</ion-content>\r\n";

/***/ }),

/***/ 47969:
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo.page.html?ngResource ***!
  \**************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  \r\n  <ion-item *ngFor=\"let pago of pagosEfectivo\">\r\n    <ion-label>\r\n      <p><b>Fecha:</b>&nbsp;&nbsp;{{pago.Fecha}}</p>\r\n      <p><b>Cliente:</b>&nbsp;&nbsp;{{pago.Cliente}}</p>\r\n      <p><b>NumFactura:</b>&nbsp;&nbsp;{{pago.NumFactura}}</p>\r\n      <p><b>Efectivo:</b>&nbsp;&nbsp;{{pago.Efectivo}}&nbsp;USD</p>\r\n      <p ><b>Estado Pago:</b>&nbsp;&nbsp;\r\n        <span [ngStyle]=\"{'color': pago.EstadoPago=='Procesado' ? 'green' : 'red'}\">{{pago.EstadoPago}}</span>\r\n      </p>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-content>";

/***/ }),

/***/ 17348:
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/contenedor-ficheros/contenedor-ficheros.page.html?ngResource ***!
  \****************************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-accordion-group>\r\n  <ion-accordion *ngFor=\"let detalleUnidad of data\">\r\n    <ion-item  slot=\"header\" color=\"light\">\r\n      <span ><b>{{detalleUnidad.name}}</b></span>\r\n    </ion-item>\r\n    <ion-list slot=\"content\" >\r\n      <app-fichero [detalleUnidad] = \"detalleUnidad\" [tipoUnidad]=\"tipoUnidad\"></app-fichero>\r\n    </ion-list>\r\n  </ion-accordion>\r\n</ion-accordion-group>";

/***/ }),

/***/ 89099:
/*!******************************************************************!*\
  !*** ./src/app/pages/vmf/ficheros/ficheros.page.html?ngResource ***!
  \******************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-item>\r\n    <ion-label>Tipo Fichero</ion-label>\r\n    <ion-select placeholder=\"Seleccione\" [(ngModel)]=\"tipoFichero\" (ionChange)=\"onFicheroSelected($event)\">\r\n      <ion-select-option value=\"medico\">Médico</ion-select-option>\r\n      <ion-select-option value=\"farmacia\">Farmacia</ion-select-option>\r\n    </ion-select>\r\n  </ion-item>\r\n  <!--Fitros de medicos-->\r\n  <app-search-combo *ngIf=\"tipoFichero=='medico'\" [data]=\"medicos\" [(selectedItem)]=\"filtro.medico\" label=\"Medico\"></app-search-combo>\r\n  <app-search-combo *ngIf=\"tipoFichero=='medico'\" [data]=\"especialidades\" [(selectedItem)]=\"filtro.especialidad\" label=\"Especialidad\"></app-search-combo>\r\n  <!--Fitros de farmacias-->\r\n  <app-search-combo *ngIf=\"tipoFichero=='farmacia'\" [data]=\"farmacias\" [(selectedItem)]=\"filtro.farmacia\" label=\"Farmacia\"></app-search-combo>\r\n  <app-search-combo *ngIf=\"tipoFichero=='farmacia'\" [data]=\"cadenaFarmacias\" [(selectedItem)]=\"filtro.cadena\" label=\"Cadena\"></app-search-combo>\r\n  \r\n  <!--Fitros comunes-->\r\n  <app-search-combo *ngIf=\"tipoFichero\" [data]=\"ciudades\" [(selectedItem)]=\"filtro.ciudad\" label=\"Ciudad\"></app-search-combo>\r\n  <div style=\"text-align: center;\">\r\n    <ion-button (click)=\"buscar()\">Buscar</ion-button>\r\n  </div>\r\n  \r\n  <!-- Farmacias -->\r\n  <app-contenedor-ficheros *ngIf=\"tipoFichero=='farmacia'\" [data]=\"result\" tipoUnidad=\"farmacia\"></app-contenedor-ficheros>\r\n  <!-- Médicos -->\r\n  <app-contenedor-ficheros *ngIf=\"tipoFichero=='medico'\" [data]=\"result\" tipoUnidad=\"medico\"></app-contenedor-ficheros>\r\n</ion-content>\r\n";

/***/ }),

/***/ 85623:
/*!***********************************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/analisis-pre-visita/analisis-pre-visita.page.html?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-item>\r\n    Visitas anteriores de <b>&nbsp;{{this.currentRuta.unidadVisita}}</b>:\r\n  </ion-item>\r\n  <ion-item *ngFor=\"let v of visitasAnteriores\">\r\n    <ion-label>\r\n      <h2>{{v.ciclo}}</h2>\r\n      <p style=\"text-wrap: wrap;\">\r\n        <b>Fecha Visita:</b> {{v.fechaVisita}}<br>\r\n        <b>Comentario:</b> {{v.comentario}}\r\n      </p>\r\n    </ion-label>\r\n    <ion-button  (click)=\"verVisita(v)\" fill=\"outline\" color=\"success\" slot=\"end\">\r\n      <ion-icon slot=\"start\" name=\"search\"></ion-icon>\r\n      Ver\r\n    </ion-button>\r\n  </ion-item>\r\n  <ion-item *ngIf=\"visitasAnteriores.length==0\">\r\n    <ion-label>\r\n      <p style=\"text-wrap: wrap;\">\r\n        No existen visitas anteriores registradas para &nbsp;<b>{{this.currentRuta.unidadVisita}}!!</b>\r\n      </p>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-content>\r\n";

/***/ }),

/***/ 31008:
/*!*************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-pedidos/rpt-pedidos.page.html?ngResource ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-loading [show]=\"procesando\" text=\"Cargando Reporte ...\"></app-loading>\r\n  <ion-item *ngIf=\"mostrarFiltro\">\r\n    <ion-label>\r\n      <b><u>Filtros Aplicados</u>:</b>\r\n      <p style=\"text-wrap: wrap;\">\r\n        <b>Fecha Desde:&nbsp;</b>&nbsp;{{filtroAplicado.fechaDesde.substring(0,10)}}\r\n      </p>\r\n      <p style=\"text-wrap: wrap;\">\r\n        <b>Fecha Hasta:&nbsp;</b>&nbsp;{{filtroAplicado.fechaHasta.substring(0,10)}}\r\n      </p>\r\n    </ion-label>\r\n  </ion-item>\r\n  <ion-item *ngIf=\"!pedidos || pedidos.length==0\">\r\n    No se han encontrado registros para el filtro aplicado!!\r\n  </ion-item>\r\n  <div *ngIf=\"pedidos && pedidos.length>0 \">\r\n    \r\n    <ion-accordion-group >\r\n      <ion-accordion *ngFor=\"let item of pedidos\">\r\n        <ion-item  slot=\"header\" color=\"light\">\r\n          <span><b>{{item.farmaciaName}} ({{item.fechaStr}})</b></span>\r\n        </ion-item>\r\n        <ion-list slot=\"content\">\r\n          <ion-item-group>\r\n            <ion-item>\r\n              <ion-label>\r\n                <b>Fecha Pedido:&nbsp;</b> {{item.fechaStr}}\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Farmacia:&nbsp;</b>{{item.distribuidorName}}\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Total:&nbsp;</b>{{item.total}} USD\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Observaciones:&nbsp;</b>{{item.observaciones}}\r\n                </p>\r\n                \r\n              </ion-label>\r\n            </ion-item>\r\n            <ion-item-divider>\r\n              Productos\r\n            </ion-item-divider>\r\n            <ion-item *ngFor=\"let linea of item.lineas\">\r\n              <ion-label>\r\n                <h2>{{linea.articuloName}}</h2>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Cantidad:</b>&nbsp;{{linea.cantidad}}\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Bonificación:</b>&nbsp;{{linea.bonificacion}}\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>% Descuento:</b>&nbsp;{{linea.porcentajeDescuento}}%\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Precio:</b>&nbsp;{{linea.articulo.precio}} USD\r\n                </p>\r\n              </ion-label>\r\n            </ion-item>\r\n            <ion-item-divider *ngIf=\"item.facturas && item.facturas.length>0\">\r\n              Facturas\r\n            </ion-item-divider>\r\n            <ion-item *ngFor=\"let factura of item.facturas\">\r\n              <ion-label>\r\n                <h2>Valor: {{factura.valor}} USD</h2>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Fecha:</b>&nbsp;{{factura.fecha.substring(0,10)}}\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Num. Fact:</b>&nbsp;{{factura.numFactura}}\r\n                </p>\r\n              </ion-label>\r\n            </ion-item>\r\n          </ion-item-group>\r\n        </ion-list>\r\n      </ion-accordion>\r\n    </ion-accordion-group>\r\n  </div>\r\n  \r\n</ion-content>\r\n";

/***/ }),

/***/ 32235:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-productos/rpt-productos.page.html?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-loading [show]=\"procesando\" text=\"Procesando...\"></app-loading>\r\n  <ion-accordion-group *ngIf=\"productos && productos.length>0\">\r\n    <ion-accordion *ngFor=\"let item of productos\">\r\n      <ion-item  slot=\"header\" color=\"light\">\r\n        <span ><b>{{item.tipoProducto}}</b></span>\r\n      </ion-item>\r\n      <ion-list slot=\"content\">\r\n        <ion-item *ngFor=\"let p of item.productos\">\r\n          <ion-label>\r\n            <h2 style=\"text-wrap: wrap;\">{{p.articulo}}</h2>\r\n            <p style=\"text-wrap: wrap;\">\r\n              <b>Cantidad:</b>{{p.cantidad}}\r\n            </p>\r\n          </ion-label>\r\n        </ion-item>\r\n      </ion-list>\r\n    </ion-accordion>\r\n  </ion-accordion-group>\r\n</ion-content>\r\n";

/***/ }),

/***/ 56848:
/*!*************************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/rpt-visitas/rpt-visitas.page.html?ngResource ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-loading [show]=\"procesando\" text=\"Cargando Reporte ...\"></app-loading>\r\n  <ion-item  *ngIf=\"mostrarFiltro\">\r\n    <ion-label>\r\n      <b><u>Filtros Aplicados</u>:</b>\r\n      <p style=\"text-wrap: wrap;\">\r\n        <b>Ciclo:</b>{{filtroAplicado.ciclo}}\r\n      </p>\r\n      <p style=\"text-wrap: wrap;\" *ngIf=\"filtroAplicado.fechaDesde\">\r\n        <b>Fecha Desde:</b>&nbsp;{{filtroAplicado.fechaDesde.substring(0,10)}}\r\n      </p>\r\n      <p style=\"text-wrap: wrap;\" *ngIf=\"filtroAplicado.fechaHasta\">\r\n        <b>Fecha Hasta:</b>&nbsp;{{filtroAplicado.fechaHasta.substring(0,10)}}\r\n      </p>\r\n    </ion-label>\r\n  </ion-item>\r\n  <ion-item *ngIf=\"!visitas || visitas.length==0 \">\r\n    No se han encontrado registros para el filtro aplicado!!\r\n  </ion-item>\r\n  \r\n  <div *ngIf=\"visitas && visitas.length>0 \">\r\n    \r\n    <ion-accordion-group >\r\n      <ion-accordion *ngFor=\"let item of visitas\">\r\n        <ion-item  slot=\"header\" color=\"light\">\r\n          <span><b>{{item.unidadVisita}}</b></span>\r\n        </ion-item>\r\n        <ion-list slot=\"content\">\r\n          <ion-item-group>\r\n            <ion-item>\r\n              <ion-label>\r\n                <b>Fecha Visita:</b> {{item.fechaVisita}}\r\n                <p *ngIf=\"item.tipo=='farmacia'\" style=\"text-wrap: wrap;\">\r\n                  <b>Personas Visita:</b>{{item.personasVisita}}\r\n                </p>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Comentario:</b>{{item.comentario}}\r\n                </p>\r\n              </ion-label>\r\n            </ion-item>\r\n            <ion-item-divider>\r\n              Productos\r\n            </ion-item-divider>\r\n            <ion-item *ngFor=\"let linea of item.lineas\">\r\n              <ion-label>\r\n                <h2>{{linea.articulo}}</h2>\r\n                <p style=\"text-wrap: wrap;\">\r\n                  <b>Cantidad:</b>{{linea.cantidad}}\r\n                </p>\r\n              </ion-label>\r\n            </ion-item>\r\n          </ion-item-group>\r\n        </ion-list>\r\n      </ion-accordion>\r\n    </ion-accordion-group>\r\n  </div>\r\n  \r\n</ion-content>\r\n";

/***/ }),

/***/ 29968:
/*!**************************************************************************!*\
  !*** ./src/app/pages/vmf/vmf-reportes/vmf-reportes.page.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  \r\n  <ion-radio-group [(ngModel)]=\"reporteEscogido\">\r\n    <ion-list-header>\r\n      <ion-label>\r\n        Seleccione el Reporte requerido \r\n      </ion-label>\r\n    </ion-list-header>\r\n    <ion-item>\r\n      <ion-label class=\"wrap\">\r\n        Visitas\r\n      </ion-label>\r\n      <ion-radio value=\"visitas\"></ion-radio>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label class=\"wrap\">\r\n        Pedidos\r\n      </ion-label>\r\n      <ion-radio value=\"pedidos\"></ion-radio>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label class=\"wrap\">\r\n       Stock de Artículos\r\n      </ion-label>\r\n      <ion-radio value=\"productos\"></ion-radio>\r\n    </ion-item>\r\n  </ion-radio-group>\r\n  <div *ngIf=\"reporteEscogido\">\r\n    <ion-list-header *ngIf=\"reporteEscogido!='productos'\">\r\n      <ion-label>\r\n        Filtros\r\n      </ion-label>\r\n    </ion-list-header>\r\n    <app-search-combo *ngIf=\"reporteEscogido=='visitas'\" [data]=\"ciclos\" [(selectedItem)]=\"filtro.cicloSeleccionado\" label=\"Ciclo\"></app-search-combo>\r\n    <app-date *ngIf=\"reporteEscogido!='productos'\" label=\"Fecha Desde\" [(dateValue)]=\"filtro.fechaDesde\"></app-date>\r\n    <app-date *ngIf=\"reporteEscogido!='productos'\" label=\"Fecha Hasta\" [(dateValue)]=\"filtro.fechaHasta\"></app-date>\r\n    <ion-item *ngIf=\"reporteEscogido=='pedidos'\">\r\n      <ion-label class=\"wrap\">\r\n        Tipo Pedido\r\n      </ion-label>\r\n      <ion-select placeholder=\"Tipo Pedido\" [(ngModel)]=\"filtro.tipoPedido\">\r\n        <ion-select-option value=\"validados\">Validados</ion-select-option>\r\n        <ion-select-option value=\"porValidar\">Por Validar</ion-select-option>\r\n      </ion-select>\r\n    </ion-item>\r\n    <div style=\"text-align: center;\">\r\n      <ion-button (click)=\"generarReporte()\">Generar Reporte</ion-button>\r\n    </div>\r\n  </div>\r\n</ion-content>\r\n\r\n";

/***/ }),

/***/ 65230:
/*!************************************************!*\
  !*** ./src/app/tabs/tabs.page.html?ngResource ***!
  \************************************************/
/***/ ((module) => {

module.exports = "<ion-tabs>\r\n  <ion-tab-bar slot=\"bottom\">\r\n    \r\n    <ion-tab-button [class]=\"notificationCss\" (click)=\"selectTab('Notificaciones')\">\r\n      <ion-icon src=\"../../assets/img/vmf/notificaciones.svg\"></ion-icon>\r\n      <ion-badge *ngIf=\"numNotifications>0\" id=\"notifications-badge\" color=\"danger\">{{numNotifications}}</ion-badge>     \r\n    </ion-tab-button>\r\n    <ion-tab-button [class]=\"homeCss\" (click)=\"selectTab('Inicio')\">\r\n      <ion-icon *ngIf=\"mostrarLogoVmf\" style=\"width: 40px; height: 40px;\" src=\"../../assets/img/vmf/home.svg\"></ion-icon>\r\n      <ion-icon *ngIf=\"!mostrarLogoVmf\" style=\"width: 40px; height: 40px;\" src=\"../../assets/img/home.svg\"></ion-icon>\r\n    </ion-tab-button>\r\n    <ion-tab-button [class]=\"configCss\" (click)=\"selectTab('Configuraciones')\">\r\n      <ion-icon src=\"../../assets/img/vmf/ajustes.svg\"></ion-icon>\r\n    </ion-tab-button>\r\n    <!--ion-tab-button [class]=\"configCss\" (click)=\"selectTab('Ayuda')\">\r\n      <ion-icon name=\"help-circle\"></ion-icon>\r\n    </ion-tab-button-->\r\n  </ion-tab-bar>\r\n</ion-tabs>\r\n";

/***/ })

}]);
//# sourceMappingURL=common.js.map