"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_ventas_pago_print-recibo_print-recibo_module_ts"],{

/***/ 83626:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/ventas/pago/print-recibo/print-recibo-routing.module.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrintReciboPageRoutingModule": () => (/* binding */ PrintReciboPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _print_recibo_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./print-recibo.page */ 51925);




const routes = [
    {
        path: '',
        component: _print_recibo_page__WEBPACK_IMPORTED_MODULE_0__.PrintReciboPage
    }
];
let PrintReciboPageRoutingModule = class PrintReciboPageRoutingModule {
};
PrintReciboPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PrintReciboPageRoutingModule);



/***/ }),

/***/ 80093:
/*!***********************************************************************!*\
  !*** ./src/app/pages/ventas/pago/print-recibo/print-recibo.module.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrintReciboPageModule": () => (/* binding */ PrintReciboPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _print_recibo_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./print-recibo-routing.module */ 83626);
/* harmony import */ var _print_recibo_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./print-recibo.page */ 51925);







let PrintReciboPageModule = class PrintReciboPageModule {
};
PrintReciboPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _print_recibo_routing_module__WEBPACK_IMPORTED_MODULE_0__.PrintReciboPageRoutingModule
        ],
        declarations: [_print_recibo_page__WEBPACK_IMPORTED_MODULE_1__.PrintReciboPage]
    })
], PrintReciboPageModule);



/***/ }),

/***/ 51925:
/*!*********************************************************************!*\
  !*** ./src/app/pages/ventas/pago/print-recibo/print-recibo.page.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrintReciboPage": () => (/* binding */ PrintReciboPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _print_recibo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./print-recibo.page.html?ngResource */ 6095);
/* harmony import */ var _print_recibo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./print-recibo.page.scss?ngResource */ 13145);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/pagoServices */ 67225);
/* harmony import */ var html_to_image__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! html-to-image */ 24971);
/* harmony import */ var _awesome_cordova_plugins_printer_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @awesome-cordova-plugins/printer/ngx */ 68509);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_configServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/configServices */ 78042);









let PrintReciboPage = class PrintReciboPage {
    constructor(pagoService, printer, userService, configService) {
        this.pagoService = pagoService;
        this.printer = printer;
        this.userService = userService;
        this.configService = configService;
        this.cargandoVistaPrevia = false;
        this.printerOption = {};
        this.pago = {};
        if (this.userService.currentUser && this.userService.currentUser.Nombre)
            this.vendedor = this.userService.currentUser.Nombre;
        this.configService.onEtiquetaConfigSetted().subscribe(localConfig => {
            this.cuadrarEtiqueta(localConfig);
        });
        this.cuadrarEtiqueta(src_app_services_configServices__WEBPACK_IMPORTED_MODULE_6__.ConfigServices.localConfig);
    }
    ngOnInit() {
        this.pagoService.onPrintRecibo().subscribe(pago => {
            this.pago = pago;
            this.base64Img = null;
            this.iniciar();
        });
    }
    cuadrarEtiqueta(localConfig) {
        if (localConfig && localConfig.etiqueta) {
            const anchoEtiqueta = localConfig.etiqueta.ancho;
            this.imgWidth = anchoEtiqueta + 'px';
        }
    }
    iniciar() {
        this.base64Img = null;
    }
    generateImageData() {
        this.cargandoVistaPrevia = true;
        var node = document.getElementById('printHtmlArea');
        html_to_image__WEBPACK_IMPORTED_MODULE_3__.toPng(node).then(dataUrl => {
            this.base64Img = dataUrl;
            const imgRecibo = document.getElementById("imgRecibo");
            imgRecibo.style.width = this.imgWidth;
            this.delay(500).then(() => {
                this.print();
                this.cargandoVistaPrevia = false;
                console.log('cargandoVistaPrevia', this.cargandoVistaPrevia);
            });
        }).catch(error => {
            console.error('error en la generacion de la imagen base64', error);
        });
    }
    print() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const printArea = document.getElementById("printImgArea").innerHTML;
            yield this.printer.print(printArea, this.printerOption);
            this.base64Img = null;
        });
    }
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};
PrintReciboPage.ctorParameters = () => [
    { type: src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_2__.PagoServices },
    { type: _awesome_cordova_plugins_printer_ngx__WEBPACK_IMPORTED_MODULE_4__.Printer },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__.UserServices },
    { type: src_app_services_configServices__WEBPACK_IMPORTED_MODULE_6__.ConfigServices }
];
PrintReciboPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-print-recibo',
        template: _print_recibo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_print_recibo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PrintReciboPage);



/***/ }),

/***/ 13145:
/*!**********************************************************************************!*\
  !*** ./src/app/pages/ventas/pago/print-recibo/print-recibo.page.scss?ngResource ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = ".recibo {\n  font-size: 8px;\n  padding: 10px;\n}\n\n.titulo {\n  font-size: 14px;\n  font-weight: bold;\n  text-align: center;\n  padding-top: 30px;\n}\n\n.subtitulo {\n  font-size: 12px;\n  font-weight: bold;\n  text-align: center;\n  padding-top: 10px;\n  border-bottom: solid 1px #000;\n}\n\ntd {\n  padding-left: 5px;\n  padding-right: 5px;\n}\n\n.tp {\n  vertical-align: top;\n}\n\n.seccion {\n  font-weight: bold;\n  font-size: 14px;\n  padding-top: 10px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInByaW50LXJlY2liby5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxjQUFBO0VBQ0EsYUFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQUVKOztBQUFBO0VBQ0ksZUFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtFQUNBLDZCQUFBO0FBR0o7O0FBREE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0FBSUo7O0FBRkE7RUFDSSxtQkFBQTtBQUtKOztBQUhBO0VBQ0ksaUJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7QUFNSiIsImZpbGUiOiJwcmludC1yZWNpYm8ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnJlY2lib3tcclxuICAgIGZvbnQtc2l6ZTogOHB4O1xyXG4gICAgcGFkZGluZzogMTBweDtcclxufVxyXG4udGl0dWxve1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nLXRvcDogMzBweDtcclxufVxyXG4uc3VidGl0dWxve1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nLXRvcDogMTBweDtcclxuICAgIGJvcmRlci1ib3R0b206IHNvbGlkIDFweCAjMDAwO1xyXG59XHJcbnRke1xyXG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XHJcbn1cclxuLnRwe1xyXG4gICAgdmVydGljYWwtYWxpZ246IHRvcDtcclxufVxyXG4uc2VjY2lvbntcclxuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgcGFkZGluZy10b3A6IDEwcHg7XHJcbn0iXX0= */";

/***/ }),

/***/ 6095:
/*!**********************************************************************************!*\
  !*** ./src/app/pages/ventas/pago/print-recibo/print-recibo.page.html?ngResource ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-button expand=\"block\" (click)=\"generateImageData()\" *ngIf=\"!cargandoVistaPrevia\">\r\n    Imprimir\r\n  </ion-button>\r\n  <div *ngIf=\"cargandoVistaPrevia\">\r\n    <ion-spinner name=\"crescent\"></ion-spinner> Cargando Vista Previa...\r\n  </div>\r\n  <!--div id=\"printHtmlArea\" *ngIf=\"!this.base64Img\" -->\r\n  <div id=\"printHtmlArea\" *ngIf=\"!this.base64Img\">\r\n    <table class=\"recibo\" width=\"250\">\r\n      <tr>\r\n        <td align=\"center\" style=\"padding-top: 15px;\">\r\n          <img src=\"../../../../../assets/img/logoLetraNegra.svg\" width=\"80px\">\r\n        </td>\r\n      </tr>\r\n      <tr>\r\n        <td class=\"subtitulo\" >Recibo de Cobro<br>{{this.pago.numRecibo}}</td>\r\n      </tr>\r\n      <tr>\r\n        <td style=\"border-bottom: solid 1px #000;\">\r\n          <p>\r\n            <b>Fecha Impresión:</b> {{this.pago.fechaImpresion}}\r\n          </p>\r\n          <p>\r\n            <b>Cliente:</b> {{pago.client}} ({{pago.rucClient}})\r\n          </p>\r\n          <p>\r\n            <b>Vendedor:</b> {{vendedor}}\r\n          </p>\r\n          <p style=\"font-size: 13px;\">\r\n            <b>Total Pagado:</b> USD {{pago.totalPagado}}\r\n          </p>\r\n        </td>\r\n      </tr>\r\n      <tr>\r\n        <td class=\"seccion\">Facturas Pagadas:</td>\r\n      </tr>\r\n      <tr>\r\n        <td style=\"padding-top: 5px;\">\r\n          <table border=\"1\">\r\n            <thead>\r\n              <th>Numero</th>\r\n              <th>Fecha</th>\r\n              <th>Saldo</th>\r\n              <th>Desc. PP</th>\r\n            </thead>\r\n            <tbody>\r\n              <tr *ngFor=\"let fact of pago.facturasAPagar\">\r\n                <td width=\"140px\">{{fact.numDoc}}</td>\r\n                <td width=\"80px\">{{fact.date}}</td>\r\n                <td *ngIf=\"fact.toPayMasProntoPago\">USD {{fact.toPayMasProntoPago.toFixed(2)}}</td>\r\n                <td *ngIf=\"fact.porcentajePP\">{{fact.porcentajePP}}%</td>\r\n              </tr>\r\n            </tbody>\r\n          </table>\r\n        </td>\r\n      </tr>\r\n      <tr>\r\n        <td class=\"seccion\">Pagos Registrados:</td>\r\n      </tr>\r\n      <tr>\r\n        <td>\r\n          <div *ngFor=\"let tp of pago.tiposPago\" style=\"border-bottom: solid 1px #000;\">\r\n            <p><b>Tipo:</b> {{tp.tipoPago}}</p>\r\n            <p class=\"tp\"><b>Monto:</b> {{tp.monto}} USD</p>\r\n            <p class=\"tp\" *ngIf=\"tp.bancoTxt\"><b>Banco:</b> {{tp.bancoTxt}}</p>\r\n            <p class=\"tp\" *ngIf=\"tp.fechaTransferencia\"><b>Fecha Transf.:</b> {{tp.fechaTransferencia.substring(0,10)}}</p>\r\n            <p class=\"tp\" *ngIf=\"tp.NumTransferencia\"><b>Num Transf:</b> {{tp.NumTransferencia}}</p>\r\n            <p class=\"tp\" *ngIf=\"tp.NumCheque\"><b>Num Cheque:</b>{{tp.NumCheque}}</p>\r\n            <p class=\"tp\" *ngIf=\"tp.Posfechado\"><b>Post Fechado:</b>{{tp.Posfechado}}</p>\r\n            <p class=\"tp\" *ngIf=\"tp.FechaVencimientoChequeStr\"><b>F. Venc:</b>{{tp.FechaVencimientoChequeStr.substring(0,10)}}</p>\r\n          </div>\r\n        </td>\r\n      </tr>\r\n      <tr>\r\n        <td class=\"seccion\">Comentarios:</td>\r\n      </tr>\r\n      <tr>\r\n        <td style=\"padding-bottom: 10px;\">{{pago.comment}}</td>\r\n      </tr>\r\n      <tr>\r\n        <td style=\"text-align: justify;\">\r\n          <i><b>Nota:</b> Los pagos detallados en este correo están sujetos a revisión del departamento de cobranzas de James Brown Pharma</i>\r\n        </td>\r\n      </tr>\r\n      \r\n    </table>\r\n  </div>\r\n  <div id=\"printImgArea\">\r\n    <img id=\"imgRecibo\" [src]=\"base64Img\"/>\r\n  </div>\r\n</ion-content>\r\n\r\n\r\n\r\n\r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_ventas_pago_print-recibo_print-recibo_module_ts.js.map