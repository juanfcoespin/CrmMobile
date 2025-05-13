"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_printer_printer_module_ts"],{

/***/ 59114:
/*!*********************************************************!*\
  !*** ./src/app/pages/printer/printer-routing.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrinterPageRoutingModule": () => (/* binding */ PrinterPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _printer_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./printer.page */ 90862);




const routes = [
    {
        path: '',
        component: _printer_page__WEBPACK_IMPORTED_MODULE_0__.PrinterPage
    }
];
let PrinterPageRoutingModule = class PrinterPageRoutingModule {
};
PrinterPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PrinterPageRoutingModule);



/***/ }),

/***/ 10029:
/*!*************************************************!*\
  !*** ./src/app/pages/printer/printer.module.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrinterPageModule": () => (/* binding */ PrinterPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _printer_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./printer-routing.module */ 59114);
/* harmony import */ var _printer_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./printer.page */ 90862);
/* harmony import */ var src_app_pipes_safePipe__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pipes/safePipe */ 25974);








let PrinterPageModule = class PrinterPageModule {
};
PrinterPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _printer_routing_module__WEBPACK_IMPORTED_MODULE_0__.PrinterPageRoutingModule
        ],
        declarations: [_printer_page__WEBPACK_IMPORTED_MODULE_1__.PrinterPage, src_app_pipes_safePipe__WEBPACK_IMPORTED_MODULE_2__.SafePipe]
    })
], PrinterPageModule);



/***/ }),

/***/ 90862:
/*!***********************************************!*\
  !*** ./src/app/pages/printer/printer.page.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrinterPage": () => (/* binding */ PrinterPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _printer_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./printer.page.html?ngResource */ 88006);
/* harmony import */ var _printer_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./printer.page.scss?ngResource */ 82991);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_printServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/printServices */ 70453);





let PrinterPage = class PrinterPage {
    constructor(printService) {
        this.printService = printService;
        this.data = '';
        this.printService.onPrint().subscribe(html => {
            this.data = html;
            console.log(this.data);
        });
    }
    ngOnInit() {
        //this.data='tmp: <b>hola</b>';
    }
};
PrinterPage.ctorParameters = () => [
    { type: src_app_services_printServices__WEBPACK_IMPORTED_MODULE_2__.PrintServices }
];
PrinterPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-printer',
        template: _printer_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_printer_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PrinterPage);



/***/ }),

/***/ 82991:
/*!************************************************************!*\
  !*** ./src/app/pages/printer/printer.page.scss?ngResource ***!
  \************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJwcmludGVyLnBhZ2Uuc2NzcyJ9 */";

/***/ }),

/***/ 88006:
/*!************************************************************!*\
  !*** ./src/app/pages/printer/printer.page.html?ngResource ***!
  \************************************************************/
/***/ ((module) => {

module.exports = "<ion-content padding>\r\n  <div [innerHTML]=\"data | safe\"></div>\r\n</ion-content> \r\n  \r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_printer_printer_module_ts.js.map