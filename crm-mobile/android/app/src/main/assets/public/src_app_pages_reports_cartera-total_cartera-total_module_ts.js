"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_reports_cartera-total_cartera-total_module_ts"],{

/***/ 51291:
/*!*******************************************************************************!*\
  !*** ./src/app/components/item-cartera-total/item-cartera-total.component.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ItemCarteraTotalComponent": () => (/* binding */ ItemCarteraTotalComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _item_cartera_total_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./item-cartera-total.component.html?ngResource */ 21896);
/* harmony import */ var _item_cartera_total_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item-cartera-total.component.scss?ngResource */ 48022);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/tabServices */ 30884);
/* harmony import */ var src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/utils/numberUtils */ 35508);








let ItemCarteraTotalComponent = class ItemCarteraTotalComponent {
    constructor(clientService, tabService, route) {
        this.clientService = clientService;
        this.tabService = tabService;
        this.route = route;
        this.cartera = [];
        this.pageStart = 0;
        this.records = 10;
    }
    ngOnInit() { }
    showCartera() {
        this.show = !this.show;
    }
    transform(value) {
        return src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_4__.NumberUtils.transform(value);
    }
    view(slidingItem, item) {
        slidingItem.close();
        this.clientService.selectClientById(item.clientRuc);
        this.route.navigateByUrl('tabs/cartera');
    }
    next() {
        this.pageStart += this.records;
    }
    prev() {
        this.pageStart -= this.records;
    }
};
ItemCarteraTotalComponent.ctorParameters = () => [
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_2__.ClientServices },
    { type: src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_3__.TabServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router }
];
ItemCarteraTotalComponent.propDecorators = {
    title: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.Input }],
    cartera: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.Input }]
};
ItemCarteraTotalComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-item-cartera-total',
        template: _item_cartera_total_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_item_cartera_total_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ItemCarteraTotalComponent);



/***/ }),

/***/ 98546:
/*!*****************************************************************************!*\
  !*** ./src/app/pages/reports/cartera-total/cartera-total-routing.module.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraTotalPageRoutingModule": () => (/* binding */ CarteraTotalPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _cartera_total_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cartera-total.page */ 27587);




const routes = [
    {
        path: '',
        component: _cartera_total_page__WEBPACK_IMPORTED_MODULE_0__.CarteraTotalPage
    }
];
let CarteraTotalPageRoutingModule = class CarteraTotalPageRoutingModule {
};
CarteraTotalPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], CarteraTotalPageRoutingModule);



/***/ }),

/***/ 39158:
/*!*********************************************************************!*\
  !*** ./src/app/pages/reports/cartera-total/cartera-total.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraTotalPageModule": () => (/* binding */ CarteraTotalPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _cartera_total_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cartera-total-routing.module */ 98546);
/* harmony import */ var _cartera_total_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cartera-total.page */ 27587);
/* harmony import */ var src_app_components_item_cartera_total_item_cartera_total_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/item-cartera-total/item-cartera-total.component */ 51291);








let CarteraTotalPageModule = class CarteraTotalPageModule {
};
CarteraTotalPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _cartera_total_routing_module__WEBPACK_IMPORTED_MODULE_0__.CarteraTotalPageRoutingModule
        ],
        declarations: [_cartera_total_page__WEBPACK_IMPORTED_MODULE_1__.CarteraTotalPage, src_app_components_item_cartera_total_item_cartera_total_component__WEBPACK_IMPORTED_MODULE_2__.ItemCarteraTotalComponent]
    })
], CarteraTotalPageModule);



/***/ }),

/***/ 27587:
/*!*******************************************************************!*\
  !*** ./src/app/pages/reports/cartera-total/cartera-total.page.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraTotalPage": () => (/* binding */ CarteraTotalPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _cartera_total_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cartera-total.page.html?ngResource */ 19866);
/* harmony import */ var _cartera_total_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cartera-total.page.scss?ngResource */ 18000);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_carteraServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/carteraServices */ 3857);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);






let CarteraTotalPage = class CarteraTotalPage {
    constructor(catalogService, carteraService) {
        this.catalogService = catalogService;
        this.carteraService = carteraService;
        this.cartera = [];
        this.carteraByAmount = [];
        this.carteraByPeriods = [];
        this.showByAmount = false;
        this.cartera = catalogService.getCatalogObjByName('cartera').data;
        this.clients = this.catalogService.getCatalogObjByName('clients');
        catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'cartera') {
                this.cartera = catalogService.getCatalogObjByName('cartera').data;
                this.loadCartera();
            }
        });
        catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'clients') {
                this.clients = this.catalogService.getCatalogObjByName('clients').data;
                this.loadCartera();
            }
        });
        this.loadCartera();
    }
    ngOnInit() { }
    loadCartera() {
        console.log("loadCartera()");
        this.carteraByAmount = [];
        this.carteraByPeriods = [];
        this.setCarteraByAmount();
        this.setCarteraByPeriod('>120 dias');
        this.setCarteraByPeriod('91-120 dias');
        this.setCarteraByPeriod('61-90 dias');
        this.setCarteraByPeriod('31-60 dias');
        this.setCarteraByPeriod('1-30 dias');
        this.setCarteraByPeriod('Corriente');
    }
    setCarteraByPeriod(period) {
        let carteraByPeriod = [];
        this.clients.data.forEach(client => {
            let carteraByPeriodAndClient = this.cartera.filter(c => c.RangoDiasVencido == period && c.CodSocioNegocio == client.id);
            let totalByClient = 0;
            carteraByPeriodAndClient.forEach(c => {
                totalByClient += c.SaldoVencido;
            });
            let item = {};
            item.clientName = client.name;
            item.clientRuc = client.id;
            item.amount = totalByClient;
            if (item.amount > 0)
                carteraByPeriod.push(item);
        });
        //sort by amount
        carteraByPeriod = carteraByPeriod.sort((a, b) => (a.amount < b.amount) ? 1 : -1);
        let ms = {};
        ms.title = period;
        ms.cartera = carteraByPeriod;
        ms.pageStart = 0;
        this.carteraByPeriods.push(ms);
    }
    setCarteraByAmount() {
        console.log(this.cartera);
        this.carteraByAmount = [];
        if (this.clients) {
            this.clients.data.forEach(client => {
                console.log(client);
                let carteraByClient = this.carteraService.getCarteraByClient(this.cartera, client.id);
                console.log(carteraByClient);
                let item = {};
                item.clientName = client.name;
                item.clientRuc = client.id;
                item.amount = this.carteraService.getTotalSaldoVencido(this.carteraService.mapCartera(carteraByClient));
                if (item.amount > 0)
                    this.carteraByAmount.push(item);
            });
            console.log(this.carteraByAmount);
        }
        //sort by amount
        this.carteraByAmount = this.carteraByAmount.sort((a, b) => (a.amount < b.amount) ? 1 : -1);
    }
};
CarteraTotalPage.ctorParameters = () => [
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_carteraServices__WEBPACK_IMPORTED_MODULE_2__.CarteraServices }
];
CarteraTotalPage = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-cartera-total',
        template: _cartera_total_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_cartera_total_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], CarteraTotalPage);



/***/ }),

/***/ 48022:
/*!********************************************************************************************!*\
  !*** ./src/app/components/item-cartera-total/item-cartera-total.component.scss?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = ".separator {\n  padding-right: 5px;\n  font-size: 12px;\n}\n\n.separator2 {\n  font-size: 13px;\n  color: #051a53;\n}\n\n.paginator {\n  zoom: 2;\n  color: #3184d1;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIml0ZW0tY2FydGVyYS10b3RhbC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsZUFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGNBQUE7QUFFSjs7QUFBQTtFQUNJLE9BQUE7RUFDQSxjQUFBO0FBR0oiLCJmaWxlIjoiaXRlbS1jYXJ0ZXJhLXRvdGFsLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNlcGFyYXRvcntcclxuICAgIHBhZGRpbmctcmlnaHQ6NXB4O1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG59XHJcbi5zZXBhcmF0b3Iye1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgY29sb3I6IHJnYig1LCAyNiwgODMpO1xyXG59XHJcbi5wYWdpbmF0b3J7XHJcbiAgICB6b29tOjIuMDtcclxuICAgIGNvbG9yOnJnYig0OSwgMTMyLCAyMDkpO1xyXG59Il19 */";

/***/ }),

/***/ 18000:
/*!********************************************************************************!*\
  !*** ./src/app/pages/reports/cartera-total/cartera-total.page.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = ".separator {\n  padding-right: 5px;\n  font-size: 12px;\n}\n\n.separator2 {\n  font-size: 13px;\n  color: #0e225f;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNhcnRlcmEtdG90YWwucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksa0JBQUE7RUFDQSxlQUFBO0FBQ0o7O0FBQ0E7RUFDSSxlQUFBO0VBQ0EsY0FBQTtBQUVKIiwiZmlsZSI6ImNhcnRlcmEtdG90YWwucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNlcGFyYXRvcntcclxuICAgIHBhZGRpbmctcmlnaHQ6NXB4O1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG59XHJcbi5zZXBhcmF0b3Iye1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgY29sb3I6IHJnYigxNCwgMzQsIDk1KTtcclxufSJdfQ== */";

/***/ }),

/***/ 21896:
/*!********************************************************************************************!*\
  !*** ./src/app/components/item-cartera-total/item-cartera-total.component.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-item-divider (click)=\"showCartera();\">\r\n  <table width=\"100%\">\r\n    <tr>\r\n      <td width=\"100%\">\r\n        <ion-label>\r\n          <h2>{{title}}</h2>\r\n        </ion-label>\r\n      </td>\r\n      <td>\r\n        <ion-icon [name]=\"show?'chevron-up-outline':'chevron-down-outline'\"></ion-icon>\r\n      </td>\r\n    </tr>\r\n  </table>\r\n  <div style=\"padding-top: 5px;\"></div>\r\n</ion-item-divider>\r\n<div *ngIf=\"show\">\r\n  <!-- paginator control -->\r\n  <table align=\"center\">\r\n    <tr>\r\n      <td colspan=\"2\" style=\"padding-top: 10px;\"></td>\r\n    </tr>\r\n    <tr>\r\n      <td>\r\n        <button [disabled]=\"pageStart < records\" (click)=\"prev()\">\r\n          <ion-icon class=\"paginator\" name=\"caret-back-outline\"></ion-icon>\r\n        </button>\r\n      </td>\r\n      <td>\r\n        <button [disabled]=\"pageStart >= cartera.length\" (click)=\"next()\">\r\n          <ion-icon class=\"paginator\" name=\"caret-forward-outline\"></ion-icon>\r\n        </button>\r\n      </td>\r\n    </tr>\r\n  </table>\r\n  <ion-item-sliding #slidingItem *ngFor=\"let item of cartera | slice:pageStart:pageStart+records\">\r\n    <ion-item>\r\n      <table width=\"100%\">\r\n        <tr>\r\n          <td class=\"separator\" width=\"80%\">{{item.clientName}} ({{item.clientRuc}})</td>\r\n          <td class=\"separator2\" align=\"right\" width=\"100px\">USD {{transform(item.amount.toFixed(2))}}</td>\r\n        </tr>\r\n      </table>\r\n    </ion-item>\r\n    <ion-item-options  (click)=\"view(slidingItem,item)\">\r\n      <ion-item-option>\r\n        Ver\r\n      </ion-item-option>\r\n    </ion-item-options>\r\n  </ion-item-sliding>\r\n</div> \r\n<div style=\"padding-top: 5px;\"></div>";

/***/ }),

/***/ 19866:
/*!********************************************************************************!*\
  !*** ./src/app/pages/reports/cartera-total/cartera-total.page.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-item-group>\r\n    <app-item-cartera-total title=\"Por Monto\" [cartera]=\"carteraByAmount\"></app-item-cartera-total>\r\n    <app-item-cartera-total [title]=\"period.title\" [cartera]=\"period.cartera\" *ngFor=\"let period of carteraByPeriods\"></app-item-cartera-total>\r\n  </ion-item-group>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_reports_cartera-total_cartera-total_module_ts.js.map