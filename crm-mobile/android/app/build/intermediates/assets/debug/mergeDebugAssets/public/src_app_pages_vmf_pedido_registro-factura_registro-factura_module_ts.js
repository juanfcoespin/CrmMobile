"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_vmf_pedido_registro-factura_registro-factura_module_ts"],{

/***/ 48386:
/*!*******************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchComboComponent": () => (/* binding */ SearchComboComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _search_combo_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./search-combo.component.html?ngResource */ 26981);
/* harmony import */ var _search_combo_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./search-combo.component.scss?ngResource */ 77246);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_utils_arrayUtils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/utils/arrayUtils */ 98596);





let SearchComboComponent = class SearchComboComponent {
    constructor() {
        //el arreglo debe tener un miembro name sino da error
        this._data = [];
        this.showLabel = true;
        this.showSearchBar = false;
        this._selectedItem = {};
        this.selectedItemChange = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.onCancel = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.dataResp = [];
    }
    get data() {
        return this._data;
    }
    set data(value) {
        this.dataResp = [];
        this._data = value;
    }
    get selectedItem() {
        return this._selectedItem;
    }
    set selectedItem(value) {
        if (!value) {
            this.encerarComponente();
            return;
        }
        if (value && value.name) {
            if (this._selectedItem && this._selectedItem.name == value.name)
                return;
            this.selectedItemString = value.name;
            //console.log(this.selectedItemString);
        }
        this.selectItem(value);
    }
    selectItem(item) {
        //console.log(item);
        this._selectedItem = item;
        if (item)
            this.selectedItemString = item.name;
        this.dataResp = [];
        this.selectedItemChange.emit(item);
    }
    borrarSeleccionado() {
        this.encerarComponente();
        this.selectItem(null);
        this.cancel(null);
    }
    encerarComponente() {
        this.selectedItemString = null;
        if (this.searchbar)
            this.searchbar.value = null;
    }
    ngOnInit() { }
    mostrarTodos() {
        if (this.clickMostrarTodos && this.dataResp && this.dataResp.length > 0) { //para que se quite la data al dar otra vez click en el searchbar
            this.dataResp = [];
            this.clickMostrarTodos = false;
            return;
        }
        this.clickMostrarTodos = true;
        if (!this.token) {
            //cuando hay muchos registros, toma los primeros 200 para que la app no se cuelgue
            this.dataResp = this.data.slice(0, 200);
        }
        else {
            this.searchByToken(this.token, this.data);
        }
    }
    search(e) {
        this.token = e.detail.value;
        if (!this.data)
            return;
        if (this.token && this.token != '')
            this.searchByToken(this.token, this.data);
        else
            this.dataResp = [];
    }
    searchByToken(token, data) {
        if (token && token != '') {
            this.dataResp = this.filter(token, data);
            this.dataResp = this.dataResp.sort((a, b) => {
                if (a.name > b.name)
                    return 1;
                return -1;
            });
        }
    }
    cancel(e) {
        //this.encerarComponente();
        this._selectedItem = {};
        this.dataResp = [];
        this.onCancel.emit();
    }
    filter(token, data) {
        let ms = [];
        token = token.toLocaleLowerCase();
        const matrixToken = token.split(' ');
        for (let item of data) {
            let strInToSearch = item.name;
            strInToSearch = strInToSearch.toLocaleLowerCase();
            if (src_app_utils_arrayUtils__WEBPACK_IMPORTED_MODULE_2__.ArrayUtils.contieneTokens(strInToSearch, matrixToken)) {
                ms.push(item);
            }
        }
        return ms;
    }
};
SearchComboComponent.ctorParameters = () => [];
SearchComboComponent.propDecorators = {
    data: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    showLabel: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    showSearchBar: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    label: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    formControlName: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    selectedItem: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    selectedItemChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }],
    onCancel: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }],
    searchbar: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.ViewChild, args: ['searchbar', { static: false },] }]
};
SearchComboComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-search-combo',
        template: _search_combo_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_search_combo_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], SearchComboComponent);



/***/ }),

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

/***/ 98596:
/*!*************************************!*\
  !*** ./src/app/utils/arrayUtils.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ArrayUtils": () => (/* binding */ ArrayUtils)
/* harmony export */ });
/* harmony import */ var _stringUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stringUtils */ 93277);

class ArrayUtils {
    static contieneTokens(texto, matrixToken) {
        if (texto) {
            texto = texto.toLocaleLowerCase();
            texto = _stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.quitarTildes(texto);
        }
        for (let token of matrixToken) {
            if (token) {
                token = token.toLowerCase();
                token = _stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.quitarTildes(token);
            }
            if (!texto.includes(token)) {
                return false;
            }
        }
        return true;
    }
    static OrderByLastFirst(me) {
        if (me != null && me.length > 1) {
            const tmpMe = Array.from(me); // se copia para no vaciar el objeto me
            const tmp = [];
            while (tmpMe.length > 0) {
                tmp.push(tmpMe.pop());
            }
            return tmp;
        }
        return me;
    }
}


/***/ }),

/***/ 77246:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "ion-icon {\n  color: #0073ff;\n}\n\n.seleccionado {\n  padding-left: 15px;\n  font-size: 13px;\n  font-weight: lighter;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNlYXJjaC1jb21iby5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGNBQUE7QUFDSjs7QUFDQTtFQUNJLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLG9CQUFBO0FBRUoiLCJmaWxlIjoic2VhcmNoLWNvbWJvLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWljb257XHJcbiAgICBjb2xvcjogIzAwNzNmZjtcclxufVxyXG4uc2VsZWNjaW9uYWRve1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxNXB4O1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGxpZ2h0ZXI7XHJcbn0iXX0= */";

/***/ }),

/***/ 517:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/registro-factura/registro-factura.page.scss?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJyZWdpc3Ryby1mYWN0dXJhLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 26981:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "\r\n<table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n  <tr *ngIf=\"showSearchBar || (showLabel && !selectedItemString)\">\r\n    <td width=\"100%\">\r\n      <ion-searchbar #searchbar *ngIf=\"this.data.length>0\" [placeholder]=\"label\" animated=\"false\"\r\n        (ionChange)=\"search($event);\" (click)=\"mostrarTodos()\" (ionClear)=\"cancel($event)\" show-clear-button=\"never\"></ion-searchbar>   \r\n    </td>\r\n  </tr>\r\n  <tr *ngIf=\"selectedItemString\">\r\n    <td class=\"seleccionado\">\r\n      <b>{{label}}: </b><span>{{selectedItemString}}</span>\r\n      <ion-icon *ngIf=\"selectedItemString\" name=\"trash-outline\" (click)=\"borrarSeleccionado()\"></ion-icon>\r\n    </td>\r\n  </tr>\r\n</table>\r\n<ion-list *ngIf=\"this.data && this.data.length>0 && dataResp && dataResp.length>0\">\r\n  <ion-item *ngFor=\"let item of dataResp\" (click)=\"selectItem(item);\">\r\n    <ion-label class=\"ion-text-wrap\">\r\n      <ion-text color=\"primary\">\r\n        <h3>{{item.name}}</h3>\r\n      </ion-text>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-list>";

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