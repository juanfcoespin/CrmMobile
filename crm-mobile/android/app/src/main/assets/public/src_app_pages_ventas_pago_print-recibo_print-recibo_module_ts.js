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

module.exports = ".recibo {\n  font-size: 8px;\n  padding: 10px;\n}\n\n.titulo {\n  font-size: 14px;\n  font-weight: bold;\n  text-align: center;\n  padding-top: 30px;\n}\n\n.subtitulo {\n  font-size: 12px;\n  font-weight: bold;\n  text-align: center;\n  padding-top: 10px;\n  border-bottom: solid 1px #000;\n}\n\ntd {\n  padding-left: 5px;\n  padding-right: 5px;\n}\n\n.tp {\n  vertical-align: top;\n}\n\n.seccion {\n  font-weight: bold;\n  font-size: 14px;\n  padding-top: 10px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInByaW50LXJlY2liby5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxjQUFBO0VBQ0EsYUFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQUVKOztBQUFBO0VBQ0ksZUFBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtFQUNBLDZCQUFBO0FBR0o7O0FBREE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0FBSUo7O0FBRkE7RUFDSSxtQkFBQTtBQUtKOztBQUhBO0VBQ0ksaUJBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7QUFNSiIsImZpbGUiOiJwcmludC1yZWNpYm8ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnJlY2lib3tcbiAgICBmb250LXNpemU6IDhweDtcbiAgICBwYWRkaW5nOiAxMHB4O1xufVxuLnRpdHVsb3tcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIHBhZGRpbmctdG9wOiAzMHB4O1xufVxuLnN1YnRpdHVsb3tcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIHBhZGRpbmctdG9wOiAxMHB4O1xuICAgIGJvcmRlci1ib3R0b206IHNvbGlkIDFweCAjMDAwO1xufVxudGR7XG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xufVxuLnRwe1xuICAgIHZlcnRpY2FsLWFsaWduOiB0b3A7XG59XG4uc2VjY2lvbntcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgcGFkZGluZy10b3A6IDEwcHg7XG59Il19 */";

/***/ }),

/***/ 6095:
/*!**********************************************************************************!*\
  !*** ./src/app/pages/ventas/pago/print-recibo/print-recibo.page.html?ngResource ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <ion-button expand=\"block\" (click)=\"generateImageData()\" *ngIf=\"!cargandoVistaPrevia\">\n    Imprimir\n  </ion-button>\n  <div *ngIf=\"cargandoVistaPrevia\">\n    <ion-spinner name=\"crescent\"></ion-spinner> Cargando Vista Previa...\n  </div>\n  <!--div id=\"printHtmlArea\" *ngIf=\"!this.base64Img\" -->\n  <div id=\"printHtmlArea\" *ngIf=\"!this.base64Img\">\n    <table class=\"recibo\" width=\"250\">\n      <tr>\n        <td align=\"center\" style=\"padding-top: 15px;\">\n          <img src=\"../../../../../assets/img/logoLetraNegra.svg\" width=\"80px\">\n        </td>\n      </tr>\n      <tr>\n        <td class=\"subtitulo\" >Recibo de Cobro<br>{{this.pago.numRecibo}}</td>\n      </tr>\n      <tr>\n        <td style=\"border-bottom: solid 1px #000;\">\n          <p>\n            <b>Fecha Impresión:</b> {{this.pago.fechaImpresion}}\n          </p>\n          <p>\n            <b>Cliente:</b> {{pago.client}} ({{pago.rucClient}})\n          </p>\n          <p>\n            <b>Vendedor:</b> {{vendedor}}\n          </p>\n          <p style=\"font-size: 13px;\">\n            <b>Total Pagado:</b> USD {{pago.totalPagado}}\n          </p>\n        </td>\n      </tr>\n      <tr>\n        <td class=\"seccion\">Facturas Pagadas:</td>\n      </tr>\n      <tr>\n        <td style=\"padding-top: 5px;\">\n          <table border=\"1\">\n            <thead>\n              <th>Numero</th>\n              <th>Fecha</th>\n              <th>Saldo</th>\n              <th>Desc. PP</th>\n            </thead>\n            <tbody>\n              <tr *ngFor=\"let fact of pago.facturasAPagar\">\n                <td width=\"140px\">{{fact.numDoc}}</td>\n                <td width=\"80px\">{{fact.date}}</td>\n                <td *ngIf=\"fact.toPayMasProntoPago\">USD {{fact.toPayMasProntoPago.toFixed(2)}}</td>\n                <td *ngIf=\"fact.porcentajePP\">{{fact.porcentajePP}}%</td>\n              </tr>\n            </tbody>\n          </table>\n        </td>\n      </tr>\n      <tr>\n        <td class=\"seccion\">Pagos Registrados:</td>\n      </tr>\n      <tr>\n        <td>\n          <div *ngFor=\"let tp of pago.tiposPago\" style=\"border-bottom: solid 1px #000;\">\n            <p><b>Tipo:</b> {{tp.tipoPago}}</p>\n            <p class=\"tp\"><b>Monto:</b> {{tp.monto}} USD</p>\n            <p class=\"tp\" *ngIf=\"tp.bancoTxt\"><b>Banco:</b> {{tp.bancoTxt}}</p>\n            <p class=\"tp\" *ngIf=\"tp.fechaTransferencia\"><b>Fecha Transf.:</b> {{tp.fechaTransferencia.substring(0,10)}}</p>\n            <p class=\"tp\" *ngIf=\"tp.NumTransferencia\"><b>Num Transf:</b> {{tp.NumTransferencia}}</p>\n            <p class=\"tp\" *ngIf=\"tp.NumCheque\"><b>Num Cheque:</b>{{tp.NumCheque}}</p>\n            <p class=\"tp\" *ngIf=\"tp.Posfechado\"><b>Post Fechado:</b>{{tp.Posfechado}}</p>\n            <p class=\"tp\" *ngIf=\"tp.FechaVencimientoChequeStr\"><b>F. Venc:</b>{{tp.FechaVencimientoChequeStr.substring(0,10)}}</p>\n          </div>\n        </td>\n      </tr>\n      <tr>\n        <td class=\"seccion\">Comentarios:</td>\n      </tr>\n      <tr>\n        <td style=\"padding-bottom: 10px;\">{{pago.comment}}</td>\n      </tr>\n      <tr>\n        <td style=\"text-align: justify;\">\n          <i><b>Nota:</b> Los pagos detallados en este correo están sujetos a revisión del departamento de cobranzas de James Brown Pharma</i>\n        </td>\n      </tr>\n      \n    </table>\n  </div>\n  <div id=\"printImgArea\">\n    <img id=\"imgRecibo\" [src]=\"base64Img\"/>\n  </div>\n</ion-content>\n\n\n\n\n\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_ventas_pago_print-recibo_print-recibo_module_ts.js.map