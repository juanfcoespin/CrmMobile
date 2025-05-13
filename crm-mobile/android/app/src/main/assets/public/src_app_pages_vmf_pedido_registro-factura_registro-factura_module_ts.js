"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_vmf_pedido_registro-factura_registro-factura_module_ts"],{

/***/ 61640:
/*!**************************************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/registro-factura/registro-factura-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroFacturaPageRoutingModule": () => (/* binding */ RegistroFacturaPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _registro_factura_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-factura.page */ 55594);




const routes = [
    {
        path: '',
        component: _registro_factura_page__WEBPACK_IMPORTED_MODULE_0__.RegistroFacturaPage
    }
];
let RegistroFacturaPageRoutingModule = class RegistroFacturaPageRoutingModule {
};
RegistroFacturaPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RegistroFacturaPageRoutingModule);



/***/ }),

/***/ 18596:
/*!******************************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/registro-factura/registro-factura.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroFacturaPageModule": () => (/* binding */ RegistroFacturaPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _registro_factura_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-factura-routing.module */ 61640);
/* harmony import */ var _registro_factura_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./registro-factura.page */ 55594);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);
/* harmony import */ var src_app_components_loading_loading_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/loading/loading.component */ 51594);









let RegistroFacturaPageModule = class RegistroFacturaPageModule {
};
RegistroFacturaPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonicModule,
            _registro_factura_routing_module__WEBPACK_IMPORTED_MODULE_0__.RegistroFacturaPageRoutingModule
        ],
        declarations: [_registro_factura_page__WEBPACK_IMPORTED_MODULE_1__.RegistroFacturaPage, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_2__.SearchComboComponent, src_app_components_loading_loading_component__WEBPACK_IMPORTED_MODULE_3__.LoadingComponent]
    })
], RegistroFacturaPageModule);



/***/ }),

/***/ 55594:
/*!****************************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/registro-factura/registro-factura.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroFacturaPage": () => (/* binding */ RegistroFacturaPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _registro_factura_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-factura.page.html?ngResource */ 94241);
/* harmony import */ var _registro_factura_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./registro-factura.page.scss?ngResource */ 517);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/pedidoServices */ 30265);










let RegistroFacturaPage = class RegistroFacturaPage extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(catalogService, ac, route, headerService) {
        super(ac);
        this.catalogService = catalogService;
        this.ac = ac;
        this.route = route;
        this.headerService = headerService;
        this.current = {};
        this.distribuidores = [];
        this.farmacias = [];
        this.pedidos = [];
        this.pedidosEncontrados = [];
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'pedidosPorRepresentante' || catalogName == 'distribuidores' || catalogName == 'farmacias') {
                this.setCatalogos();
            }
        });
        /*this.headerService.onPageChanged().subscribe(urlPage=>{
          if(urlPage=='/tabs/registroFactura')
            this.clear();
        });*/
    }
    ngOnInit() {
        this.setCatalogos();
    }
    setCatalogos() {
        this.distribuidores = this.catalogService.getCatalogByName('distribuidores');
        this.farmacias = this.catalogService.getCatalogByName('farmacias');
        this.farmacias.forEach(f => f.name = f.farmacia);
        this.pedidos = this.catalogService.getCatalogByName('pedidosPorRepresentante');
        console.log(this.pedidos);
    }
    buscar() {
        this.buscarPress = true;
        this.cargandoPedidos = true;
        let porDistribuidor = false;
        let porFarmacia = false;
        let validados = false;
        console.log(this.current);
        if (this.current.distribuidor)
            porDistribuidor = true;
        if (this.current.farmacia)
            porFarmacia = true;
        if (this.current.tipoPedido == 'validados')
            validados = true;
        if (!porDistribuidor && !porFarmacia) {
            this.show('Debe seleccionar el distribuidor o la farmacia para encontrar el pedido!!');
            this.cargandoPedidos = false;
            return;
        }
        //llena los pedidos correspondiente a la búsqueda
        if (porDistribuidor && porFarmacia) {
            this.pedidosEncontrados = this.pedidos.filter(p => p.distribuidor_id == this.current.distribuidor.id && p.farmacia_id == this.current.farmacia.id);
            this.cargandoPedidos = false;
        }
        else if (porDistribuidor) {
            this.pedidosEncontrados = this.pedidos.filter(p => p.distribuidor_id == this.current.distribuidor.id);
            this.cargandoPedidos = false;
        }
        else if (porFarmacia) {
            this.pedidosEncontrados = this.pedidos.filter(p => p.farmacia_id == this.current.farmacia.id);
            this.cargandoPedidos = false;
        }
        if (validados)
            this.pedidosEncontrados = this.pedidosEncontrados.filter(p => p.facturas.length > 0);
        else
            this.pedidosEncontrados = this.pedidosEncontrados.filter(p => p.facturas.length == 0);
        //console.log(this.pedidosEncontrados);
        //this.pedidosEncontrados.forEach(p=>console.log(p.facturas.length));
    }
    clear() {
        console.log("clear");
        this.buscarPress = false;
        this.current = {};
        this.pedidosEncontrados = [];
    }
    editarPedido(pedido) {
        src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_5__.PedidoServices.cachePedido = pedido;
        this.route.navigateByUrl('/tabs/pedido');
    }
};
RegistroFacturaPage.ctorParameters = () => [
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__.HeaderServices }
];
RegistroFacturaPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-registro-factura',
        template: _registro_factura_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_registro_factura_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RegistroFacturaPage);



/***/ }),

/***/ 517:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/registro-factura/registro-factura.page.scss?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJyZWdpc3Ryby1mYWN0dXJhLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 94241:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/registro-factura/registro-factura.page.html?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-item-group >\r\n    <ion-item-divider>\r\n      <ion-label>Filtrar Pedidos Por:</ion-label>\r\n    </ion-item-divider>\r\n    <app-search-combo [data]=\"distribuidores\" [(selectedItem)]=\"current.distribuidor\"  label=\"Distribuidor\" ></app-search-combo>\r\n    <app-search-combo [data]=\"farmacias\" [(selectedItem)]=\"current.farmacia\" label=\"Farmacia\"></app-search-combo>\r\n    <ion-item>\r\n      <ion-label class=\"wrap\">\r\n        Tipo Pedido\r\n      </ion-label>\r\n      <ion-select placeholder=\"Tipo Pedido\" [(ngModel)]=\"current.tipoPedido\">\r\n        <ion-select-option value=\"validados\">Validados</ion-select-option>\r\n        <ion-select-option value=\"porValidar\">Por Validar</ion-select-option>\r\n      </ion-select>\r\n    </ion-item>\r\n    <div *ngIf=\"!cargandoPedidos\" style=\"text-align: center;\">\r\n      <ion-button fill=\"outline\" (click)=\"buscar()\">Buscar Pedidos</ion-button>\r\n    </div>\r\n    <app-loading [show]=\"cargandoPedidos\" text=\"Cargando Pedidos ...\"></app-loading>\r\n    <ion-item-divider *ngIf=\"pedidosEncontrados && pedidosEncontrados.length>0\">\r\n      <ion-label>Pedidos Encontrados:</ion-label>\r\n    </ion-item-divider>\r\n    <ion-item *ngFor=\"let p of pedidosEncontrados\">\r\n      <ion-label>\r\n        <h3><b>Distribuidor:</b> {{p.distribuidorName}}</h3>\r\n        <h3><b>Farmacia:</b> {{p.farmaciaName}}</h3>\r\n        <p style=\"text-wrap: wrap;\"><b>Fecha:</b> {{p.fechaStr}}</p>\r\n        <p style=\"text-wrap: wrap;\"><b>Total:</b> {{p.total.toFixed(2)}}</p>\r\n      </ion-label>\r\n      <ion-button  (click)=\"editarPedido(p)\" fill=\"outline\" color=\"success\" slot=\"end\">\r\n        <ion-icon slot=\"start\" name=\"create-outline\"></ion-icon>\r\n        Editar\r\n      </ion-button>\r\n      \r\n\r\n    </ion-item>\r\n    <ion-item *ngIf=\"buscarPress && (!pedidosEncontrados || pedidosEncontrados.length==0)\">\r\n      No se han encontrado registros para el filtro aplicado!!\r\n    </ion-item>\r\n  </ion-item-group>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_vmf_pedido_registro-factura_registro-factura_module_ts.js.map