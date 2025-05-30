"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_reports_order-report_order-report_module_ts"],{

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

/***/ 26739:
/*!***************************************************************************!*\
  !*** ./src/app/pages/reports/order-report/order-report-routing.module.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderReportPageRoutingModule": () => (/* binding */ OrderReportPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _order_report_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./order-report.page */ 16409);




const routes = [
    {
        path: '',
        component: _order_report_page__WEBPACK_IMPORTED_MODULE_0__.OrderReportPage
    }
];
let OrderReportPageRoutingModule = class OrderReportPageRoutingModule {
};
OrderReportPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], OrderReportPageRoutingModule);



/***/ }),

/***/ 52277:
/*!*******************************************************************!*\
  !*** ./src/app/pages/reports/order-report/order-report.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderReportPageModule": () => (/* binding */ OrderReportPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _order_report_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./order-report-routing.module */ 26739);
/* harmony import */ var _order_report_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./order-report.page */ 16409);
/* harmony import */ var src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/client-info/client-info.module */ 3842);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);









let OrderReportPageModule = class OrderReportPageModule {
};
OrderReportPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonicModule,
            _order_report_routing_module__WEBPACK_IMPORTED_MODULE_0__.OrderReportPageRoutingModule,
            src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_2__.ClientInfoModule,
        ],
        declarations: [_order_report_page__WEBPACK_IMPORTED_MODULE_1__.OrderReportPage, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_3__.SearchComboComponent]
    })
], OrderReportPageModule);



/***/ }),

/***/ 16409:
/*!*****************************************************************!*\
  !*** ./src/app/pages/reports/order-report/order-report.page.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderReportPage": () => (/* binding */ OrderReportPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _order_report_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./order-report.page.html?ngResource */ 62454);
/* harmony import */ var _order_report_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./order-report.page.scss?ngResource */ 1808);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/msg/orderMsg */ 48763);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/orderServices */ 30891);
/* harmony import */ var src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/tabServices */ 30884);









let OrderReportPage = class OrderReportPage {
    constructor(clientService, orderService, catalogServices, tabService) {
        this.clientService = clientService;
        this.orderService = orderService;
        this.catalogServices = catalogServices;
        this.tabService = tabService;
        this.clientOrders = [];
        this.orders = [];
        this.clients = [];
        catalogServices.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'syncOrders') {
                this.viewOrders();
            }
        });
        this.clients = this.catalogServices.getCatalogByName('clients');
    }
    ngOnInit() {
        this.viewOrders();
    }
    viewOrders() {
        this.orders = this.catalogServices.getCatalogByName('syncOrders');
        if (this.selectedClient)
            this.loadOrdersByClient(this.selectedClient);
    }
    viewOrder(slidingItem, order) {
        this.orderService.showSelectedOrderOnOrderPage(slidingItem, order, 'orderToView', src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_2__.eCacheOrderType.View);
    }
    onClientSelected(client) {
        console.log(client);
        this.selectedClient = client;
        this.loadOrdersByClient(client);
    }
    loadOrdersByClient(client) {
        if (client && this.orders) {
            this.clientOrders = this.orders.filter(o => o.CodCliente == client.id);
        }
    }
};
OrderReportPage.ctorParameters = () => [
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__.ClientServices },
    { type: src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_5__.OrderServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_6__.TabServices }
];
OrderReportPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-order-report',
        template: _order_report_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_order_report_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], OrderReportPage);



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

/***/ 1808:
/*!******************************************************************************!*\
  !*** ./src/app/pages/reports/order-report/order-report.page.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = "table > thead > th {\n  font-size: 14px;\n  text-align: center;\n}\n\ntable > tbody > tr > td {\n  font-size: 11px;\n  padding-left: 10px;\n  padding-right: 10px;\n}\n\n.orderItem {\n  border-top: solid 1px #c7c6c6;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm9yZGVyLXJlcG9ydC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7QUFDSjs7QUFDQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0FBRUo7O0FBQUE7RUFDSSw2QkFBQTtBQUdKIiwiZmlsZSI6Im9yZGVyLXJlcG9ydC5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJ0YWJsZT50aGVhZD50aHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG50YWJsZT50Ym9keT50cj50ZHtcclxuICAgIGZvbnQtc2l6ZTogMTFweDtcclxuICAgIHBhZGRpbmctbGVmdDogMTBweDtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDEwcHg7XHJcbn1cclxuLm9yZGVySXRlbXtcclxuICAgIGJvcmRlci10b3A6IHNvbGlkIDFweCByZ2IoMTk5LCAxOTgsIDE5OCk7XHJcbn0iXX0= */";

/***/ }),

/***/ 26981:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "\r\n<table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n  <tr *ngIf=\"showSearchBar || (showLabel && !selectedItemString)\">\r\n    <td width=\"100%\">\r\n      <ion-searchbar #searchbar *ngIf=\"this.data.length>0\" [placeholder]=\"label\" animated=\"false\"\r\n        (ionChange)=\"search($event);\" (click)=\"mostrarTodos()\" (ionClear)=\"cancel($event)\" show-clear-button=\"never\"></ion-searchbar>   \r\n    </td>\r\n  </tr>\r\n  <tr *ngIf=\"selectedItemString\">\r\n    <td class=\"seleccionado\">\r\n      <b>{{label}}: </b><span>{{selectedItemString}}</span>\r\n      <ion-icon *ngIf=\"selectedItemString\" name=\"trash-outline\" (click)=\"borrarSeleccionado()\"></ion-icon>\r\n    </td>\r\n  </tr>\r\n</table>\r\n<ion-list *ngIf=\"this.data && this.data.length>0 && dataResp && dataResp.length>0\">\r\n  <ion-item *ngFor=\"let item of dataResp\" (click)=\"selectItem(item);\">\r\n    <ion-label class=\"ion-text-wrap\">\r\n      <ion-text color=\"primary\">\r\n        <h3>{{item.name}}</h3>\r\n      </ion-text>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-list>";

/***/ }),

/***/ 62454:
/*!******************************************************************************!*\
  !*** ./src/app/pages/reports/order-report/order-report.page.html?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <!--app-search-client (onClick)=\"onClientSelected($event)\"></app-search-client-->\r\n  <app-search-combo [data]=\"this.clients\"\r\n    (selectedItemChange)=\"onClientSelected($event)\"\r\n    label=\"Cliente\"></app-search-combo>\r\n  <ion-list>\r\n      <ion-item-group>\r\n        <ion-item-divider>\r\n          <ion-label>Pedidos Sincronizados</ion-label>\r\n        </ion-item-divider>\r\n        <ion-item-sliding #slidingItem *ngFor=\"let order of clientOrders\">\r\n          <ion-item >\r\n            <table>\r\n              <tbody>\r\n                <tr>\r\n                  <td>{{order.CodCliente}}<br>{{order.client}}</td>\r\n                  <td>USD {{order.total.toFixed(2)}}</td>\r\n                  <td>{{order.orderDate}}</td>\r\n                </tr>\r\n              </tbody>\r\n            </table>\r\n          </ion-item>\r\n          <ion-item-options (click)=\"viewOrder(slidingItem, order)\">\r\n            <ion-item-option>\r\n              Ver\r\n            </ion-item-option>\r\n          </ion-item-options>\r\n        </ion-item-sliding>\r\n      </ion-item-group>\r\n  </ion-list>\r\n</ion-content>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_reports_order-report_order-report_module_ts.js.map