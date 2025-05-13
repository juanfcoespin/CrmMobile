"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_reports_order-report_order-report_module_ts"],{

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

/***/ 1808:
/*!******************************************************************************!*\
  !*** ./src/app/pages/reports/order-report/order-report.page.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = "table > thead > th {\n  font-size: 14px;\n  text-align: center;\n}\n\ntable > tbody > tr > td {\n  font-size: 11px;\n  padding-left: 10px;\n  padding-right: 10px;\n}\n\n.orderItem {\n  border-top: solid 1px #c7c6c6;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm9yZGVyLXJlcG9ydC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7QUFDSjs7QUFDQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0FBRUo7O0FBQUE7RUFDSSw2QkFBQTtBQUdKIiwiZmlsZSI6Im9yZGVyLXJlcG9ydC5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJ0YWJsZT50aGVhZD50aHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxufVxyXG50YWJsZT50Ym9keT50cj50ZHtcclxuICAgIGZvbnQtc2l6ZTogMTFweDtcclxuICAgIHBhZGRpbmctbGVmdDogMTBweDtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDEwcHg7XHJcbn1cclxuLm9yZGVySXRlbXtcclxuICAgIGJvcmRlci10b3A6IHNvbGlkIDFweCByZ2IoMTk5LCAxOTgsIDE5OCk7XHJcbn0iXX0= */";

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