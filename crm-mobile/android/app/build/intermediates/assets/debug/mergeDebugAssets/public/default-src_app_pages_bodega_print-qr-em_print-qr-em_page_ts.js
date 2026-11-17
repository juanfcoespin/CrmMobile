"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts"],{

/***/ 45627:
/*!**************************************************************!*\
  !*** ./src/app/pages/bodega/print-qr-em/print-qr-em.page.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PrintQrEMPage": () => (/* binding */ PrintQrEMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _print_qr_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./print-qr-em.page.html?ngResource */ 48929);
/* harmony import */ var _print_qr_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./print-qr-em.page.scss?ngResource */ 46732);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _awesome_cordova_plugins_printer_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @awesome-cordova-plugins/printer/ngx */ 68509);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/utils/configUtils */ 52196);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var html_to_image__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! html-to-image */ 24971);
/* harmony import */ var src_app_services_configServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/configServices */ 78042);











let PrintQrEMPage = class PrintQrEMPage extends _basePage__WEBPACK_IMPORTED_MODULE_5__.BasePage {
    constructor(ac, printer, configService) {
        super(ac);
        this.printer = printer;
        this.configService = configService;
        this.data = {};
        this.printerOption = {};
        this.bultos = [];
        this.imgBultos = []; // para poner en número de bulto
        this.stringData = null;
        this.cargandoVistaPrevia = false;
        this.textoBtn = 'Imprimir QR(s)';
        //numEtiquetasPorPagina:number=200;
        this.pageStart = 0;
        this.records = 200;
        this.saldoEnCaja = 0;
        this.idComponent = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_4__.StringUtils.getUnicKey();
        this.configService.onEtiquetaConfigSetted().subscribe(localConfig => {
            this.cuadrarEtiqueta(localConfig);
        });
        this.cuadrarEtiqueta(src_app_services_configServices__WEBPACK_IMPORTED_MODULE_7__.ConfigServices.localConfig);
        this.setPrinterOption();
    }
    next() {
        this.pageStart += this.records;
    }
    prev() {
        this.pageStart -= this.records;
    }
    cuadrarEtiqueta(localConfig) {
        console.log('cuadrando etiqueta');
        console.log(localConfig);
        if (localConfig && localConfig.etiqueta) {
            this.anchoEtiqueta = localConfig.etiqueta.ancho;
            this.altoEtiqueta = localConfig.etiqueta.alto;
            this.paddingTop = localConfig.etiqueta.top;
            this.paddingLeft = localConfig.etiqueta.left;
        }
    }
    setPrinterOption() {
        this.printerOption.monochrome = true;
        this.printerOption.orientation = 'landscape'; //horizontal
        this.printerOption.autoFit = false;
        this.printerOption.margin = false;
    }
    ngOnInit() {
        if (this.data) {
            if (this.data.Lote) {
                this.stringData = src_app_utils_configUtils__WEBPACK_IMPORTED_MODULE_3__.ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo') + this.data.Lote;
            }
            if (this.data.CodArticulo)
                this.stringData += '&codArticulo=' + this.data.CodArticulo;
            console.log(this.stringData);
            let cantBultos = this.data.Bultos;
            if (this.data.EsPT && this.data.CantidadPT) {
                let cantBultosCalculada = this.data.Cantidad / this.data.CantidadPT; //la cantidad existente para la cantidad que biene en cada caja
                const valorEnteroCantBultosCalculada = parseInt(cantBultosCalculada.toString());
                let factorSaldoEnCaja = cantBultosCalculada - valorEnteroCantBultosCalculada;
                if (factorSaldoEnCaja > 0)
                    this.saldoEnCaja = Math.round(this.data.CantidadPT * factorSaldoEnCaja); //el saldo en cantidad de artículos del último bulto
                if (cantBultosCalculada > valorEnteroCantBultosCalculada)
                    cantBultos = valorEnteroCantBultosCalculada + 1;
                this.data.Bultos = cantBultos;
            }
            if (cantBultos == 0) {
                cantBultos = 1;
                this.data.Bultos = 1;
            }
            for (let i = 1; i <= cantBultos; i++) {
                this.bultos.push(i);
            }
        }
    }
    generateImageDataQr() {
        this.cargandoVistaPrevia = true;
        var node = document.getElementById('image-section' + this.idComponent);
        console.log(node);
        if (!this.base64Img) {
            html_to_image__WEBPACK_IMPORTED_MODULE_6__.toPng(node).then(dataUrl => {
                this.base64Img = dataUrl;
                this.cargandoVistaPrevia = false;
            }).catch(error => {
                console.error('error en la generacion de la imagen base64', error);
            });
        }
        this.generateImgBultos();
    }
    generateImgBultos() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            try {
                if (this.imgBultos.length == 0) {
                    this.cargandoVistaPrevia = true;
                    const cantBultos = this.data.Bultos;
                    console.log(cantBultos);
                    var node = document.getElementById(this.idComponent + 'Tmp');
                    for (let i = 1; i <= cantBultos; i++) {
                        var cantidad = 0;
                        if (!this.data.EsPT) //para materia prima
                            cantidad = this.data.Cantidad;
                        else {
                            cantidad = (i == cantBultos) ? this.saldoEnCaja : this.data.CantidadPT;
                        }
                        var strHtml = "<b>Cant.: </b>" + cantidad + " " + this.data.UnidadMedida + ", <b>Bulto</b>: " + i + " de " + cantBultos;
                        node.innerHTML = strHtml;
                        var base64Img = yield html_to_image__WEBPACK_IMPORTED_MODULE_6__.toPng(node);
                        this.imgBultos.push(base64Img);
                    }
                    node.style.display = 'none';
                    this.cargandoVistaPrevia = false;
                }
            }
            catch (error) {
                console.log(error);
                this.cargandoVistaPrevia = false;
            }
        });
    }
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    printQr() {
        const printArea = document.getElementById(this.idComponent).innerHTML;
        this.printer.print(printArea, this.printerOption);
    }
};
PrintQrEMPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.AlertController },
    { type: _awesome_cordova_plugins_printer_ngx__WEBPACK_IMPORTED_MODULE_2__.Printer },
    { type: src_app_services_configServices__WEBPACK_IMPORTED_MODULE_7__.ConfigServices }
];
PrintQrEMPage.propDecorators = {
    data: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_10__.Input }]
};
PrintQrEMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
        selector: 'app-print-qr-em',
        template: _print_qr_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_print_qr_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PrintQrEMPage);



/***/ }),

/***/ 46732:
/*!***************************************************************************!*\
  !*** ./src/app/pages/bodega/print-qr-em/print-qr-em.page.scss?ngResource ***!
  \***************************************************************************/
/***/ ((module) => {

module.exports = "span {\n  font-size: 10px;\n  text-align: center;\n}\n\ntable {\n  font-size: 9px;\n}\n\n.contornoData {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-right: solid 1px #000000;\n  border-top: solid 1px #000000;\n  border-bottom: solid 1px #000000;\n  width: 220px;\n}\n\n.bulto {\n  font-size: 6;\n  color: red;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInByaW50LXFyLWVtLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtBQUNKOztBQUNBO0VBQ0ksY0FBQTtBQUVKOztBQUFBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtFQUNBLCtCQUFBO0VBQ0EsNkJBQUE7RUFDQSxnQ0FBQTtFQUNBLFlBQUE7QUFHSjs7QUFEQTtFQUNJLFlBQUE7RUFDQSxVQUFBO0FBSUoiLCJmaWxlIjoicHJpbnQtcXItZW0ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsic3BhbntcbiAgICBmb250LXNpemU6IDEwcHg7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxudGFibGV7XG4gICAgZm9udC1zaXplOiA5cHg7XG59XG4uY29udG9ybm9EYXRhe1xuICAgIHBhZGRpbmctbGVmdDogNXB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcbiAgICBib3JkZXItcmlnaHQ6c29saWQgMXB4ICMwMDAwMDA7XG4gICAgYm9yZGVyLXRvcDpzb2xpZCAxcHggIzAwMDAwMDtcbiAgICBib3JkZXItYm90dG9tOnNvbGlkIDFweCAjMDAwMDAwO1xuICAgIHdpZHRoOiAyMjBweDtcbn1cbi5idWx0b3tcbiAgICBmb250LXNpemU6IDY7XG4gICAgY29sb3I6IHJlZDtcbn1cblxuIl19 */";

/***/ }),

/***/ 48929:
/*!***************************************************************************!*\
  !*** ./src/app/pages/bodega/print-qr-em/print-qr-em.page.html?ngResource ***!
  \***************************************************************************/
/***/ ((module) => {

module.exports = "<div style=\"padding-left: 15px;\">\n  <span *ngIf=\"data.EsPT\"><b>Bodega Destino:</b> {{this.data.BodegaDestino}}</span><br *ngIf=\"data.EsPT\">\n  <span><b>Bultos:</b> {{this.data.Bultos}}</span><br>\n  <span><b>Bultos</b> generados: {{this.imgBultos.length}}</span>\n</div>\n\n<div *ngIf=\"this.base64Img && this.data.Bultos > records\">Etiquetas por página: {{records}}</div>\n<table align=\"center\" *ngIf=\"this.base64Img && this.data.Bultos > records && this.imgBultos.length==this.data.Bultos\">\n  <tr>\n    <td colspan=\"2\" style=\"padding-top: 10px;\"></td>\n  </tr>\n  <tr>\n    <td>\n      <button [disabled]=\"pageStart < records\" (click)=\"prev()\">\n        <ion-icon class=\"paginator\" name=\"caret-back-outline\"></ion-icon>\n      </button>\n    </td>\n    <td>\n      <button [disabled]=\"pageStart >= this.bultos.length\" (click)=\"next()\">\n        <ion-icon class=\"paginator\" name=\"caret-forward-outline\"></ion-icon>\n      </button>\n    </td>\n  </tr>\n</table>\n<ion-button expand=\"block\" (click)=\"generateImageDataQr()\" *ngIf=\"!this.base64Img\">\n  Cargar Vista Previa\n</ion-button>\n<ion-button expand=\"block\" color=\"warning\" (click)=\"printQr()\" *ngIf=\"this.imgBultos.length==this.data.Bultos\">\n  Imprimir QR(s)\n</ion-button>\n<div *ngIf=\"cargandoVistaPrevia\">\n  <ion-spinner name=\"crescent\"></ion-spinner> Cargando Vista Previa...\n</div>\n<div *ngIf=\"!this.base64Img\">\n  <div id=\"image-section{{idComponent}}\">\n    <table cellpadding=\"0\" cellspacing=\"0\">\n      <tr>\n        <td>\n          <qrcode [qrdata]=\"stringData\" allowEmptyString=\"true\" [elementType]=\"svg\" margin=\"0\" errorCorrectionLevel=\"M\">\n          </qrcode>\n        </td>\n        <td class=\"contornoData\">\n          <table cellpadding=\"0\" cellspacing=\"0\">\n            <tr>\n              <td colspan=\"2\" align=\"center\">\n                <table cellpadding=\"0\" cellspacing=\"0\">\n                  <tr>\n                    <td style=\"padding-right: 10px; padding-top: 10px;\"><img src=\"../../../../assets/img/logo.svg\"\n                        width=\"25px\"></td>\n                    <td style=\"font-size: 8px;\"><b>{{data.EsPT?data.CodPoePT:data.CodPoe}}</b></td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n            <tr>\n              <td colspan=\"2\" align=\"center\" style=\"font-size: 8px;\"><b>{{data.Articulo}}</b></td>\n            </tr>\n            <tr *ngIf=\"data.EsPT\">\n              <td colspan=\"2\"><b>Titular del Producto</b></td>\n            </tr>\n            <tr *ngIf=\"data.EsPT\">\n              <td colspan=\"2\">{{data.Cliente}}</td>\n            </tr>\n            <tr *ngIf=\"data.EsPT\">\n              <td colspan=\"2\"><b>Cond. Almac.: </b>{{data.CondicionAlmacenamientoPT}}</td>\n            </tr>\n            <tr *ngIf=\"!data.EsPT\">\n              <td colspan=\"2\"><b>Fabricante</b></td>\n            </tr>\n            <tr *ngIf=\"!data.EsPT\">\n              <td colspan=\"2\">{{data.Fabricante}}</td>\n            </tr>\n            <tr *ngIf=\"!data.EsPT\">\n              <td colspan=\"2\"><b>Lote Fabricante</b></td>\n            </tr>\n            <tr *ngIf=\"!data.EsPT\">\n              <td colspan=\"2\">{{data.LoteFabricante}}</td>\n            </tr>\n            <tr>\n              <td>\n                <table>\n                  <tr>\n                    <td><b>CodArticulo</b>:</td>\n                  </tr>\n                  <tr>\n                    <td>{{data.CodArticulo}}</td>\n                  </tr>\n                </table>\n              </td>\n              <td>\n                <table>\n                  <tr>\n                    <td><b>Lote</b>:</td>\n                  </tr>\n                  <tr>\n                    <td>{{data.Lote}}</td>\n                  </tr>\n                </table>\n              </td>\n            </tr>\n            <tr>\n              <td><b>FFab</b>: {{data.FechaFabricacion}}</td>\n              <td><b>FVen</b>: {{data.FechaVencimiento}}</td>\n            </tr>\n            <tr>\n              <td *ngIf=\"!data.EsPT\"><b>FRetest</b>: {{data.FechaRetest}}</td>\n              <td *ngIf=\"data.EsPT\"><b>Emp. Por</b>: {{data.ResponsableEmpaque}}</td>\n            </tr>\n          </table>\n        </td>\n      </tr>\n    </table>\n  </div>\n</div>\n\n\n<br>\n<!-- Se utiliza para generar la imagen de los bultos -->\n<table>\n  <tr>\n    <td id=\"{{idComponent}}Tmp\"></td>\n  </tr>\n</table>\n<div id=\"{{idComponent}}\" *ngIf=\"this.base64Img\">\n  <ion-item-sliding #slidingItem *ngFor=\"let b of this.bultos | slice:pageStart:pageStart+records\">\n    <ion-item>\n      <div [ngStyle]=\"{'padding-top': paddingTop, 'padding-left': paddingLeft}\">\n        <table>\n          <tr>\n            <td>\n              <img [src]=\"this.base64Img\" [height]=\"altoEtiqueta\" [width]=\"anchoEtiqueta\">\n            </td>\n          </tr>\n          <tr>\n            <td align=\"right\">\n              <img [src]=\"this.imgBultos[b-1]\" height=\"10\">\n            </td>\n          </tr>\n        </table>\n      </div>\n    </ion-item>\n  </ion-item-sliding>\n</div>";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts.js.map