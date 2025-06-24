"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_pages_bodega_mover-articulo_mover-articulo-routing_module_ts"],{

/***/ 61984:
/*!******************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo/mover-articulo-routing.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MoverArticuloPageRoutingModule": () => (/* binding */ MoverArticuloPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _mover_articulo_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mover-articulo.page */ 62165);




const routes = [
    {
        path: '',
        component: _mover_articulo_page__WEBPACK_IMPORTED_MODULE_0__.MoverArticuloPage
    }
];
let MoverArticuloPageRoutingModule = class MoverArticuloPageRoutingModule {
};
MoverArticuloPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], MoverArticuloPageRoutingModule);



/***/ }),

/***/ 62165:
/*!********************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo/mover-articulo.page.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MoverArticuloPage": () => (/* binding */ MoverArticuloPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _mover_articulo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mover-articulo.page.html?ngResource */ 50841);
/* harmony import */ var _mover_articulo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mover-articulo.page.scss?ngResource */ 53134);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../basePage */ 94552);











let MoverArticuloPage = class MoverArticuloPage extends _basePage__WEBPACK_IMPORTED_MODULE_7__.BasePage {
    constructor(ac, actionSheetController, bodegaService, catalogService, userService) {
        super(ac);
        this.actionSheetController = actionSheetController;
        this.bodegaService = bodegaService;
        this.catalogService = catalogService;
        this.userService = userService;
        this.ms = {};
        this.desde = {};
        this.cargando = false;
        this.bodegas = [];
        this.ubicacionesYDetArticulo = {};
        this.bodegasDestino = [];
        this.transfiriendo = false;
        this.currentMovimiento = {};
        this.editingMovimiento = false;
    }
    ngOnInit() { }
    loteArticuloChange(loteYcodArticulo) {
        console.log(loteYcodArticulo);
        this.getUbicacionesYDetArticuloPorLote(loteYcodArticulo);
    }
    getUbicacionesYDetArticuloPorLote(loteYcodArticulo) {
        this.cargando = true;
        this.bodegaService.getUbicacionesYDetArticuloPorLote(loteYcodArticulo).subscribe(me => {
            this.cargando = false;
            console.log(me);
            if (me.Error) {
                this.show(me.Error);
            }
            else {
                this.ubicacionesYDetArticulo = me;
                this.ms.CodArticulo = this.ubicacionesYDetArticulo.CodArticulo;
            }
        }, error => {
            this.cargando = false;
            console.log(error);
            if (error && error.message)
                this.show(error.message);
        });
    }
    validarUbicacion() {
        if (this.desde.Ubicacion == this.currentMovimiento.UbicacionHasta) {
            this.show("La ubicación destino no puede ser igual a la de origen!!");
            return false;
        }
        return true;
    }
    cantMovimientoCorrecta() {
        if (!this.currentMovimiento.Cantidad) {
            this.show("Debe registrar la cantidad!!");
            return false;
        }
        if (this.currentMovimiento.Cantidad <= 0) {
            this.show("La cantidad registrada debe ser > 0 !!");
            return false;
        }
        let cantEnMovimientos = 0;
        this.ms.movimientos.filter(p => p.UbicacionDesde == this.desde.Ubicacion).forEach(m => cantEnMovimientos += m.Cantidad);
        cantEnMovimientos += this.currentMovimiento.Cantidad;
        if (cantEnMovimientos > this.desde.CantUbicacion) {
            const msg = 'La cantidad seleccionada y sus movimientos no puede ser mayor a la cantidad origen: ' + this.desde.Ubicacion + ': (' + this.desde.CantUbicacion + ')';
            this.show(msg);
            return false;
        }
        return true;
    }
    movimientoValido() {
        if (!this.ms.movimientos) {
            this.ms.movimientos = [];
        }
        if (!this.validarUbicacion()) {
            return false;
        }
        if (!this.cantMovimientoCorrecta())
            return false;
        return true;
    }
    guardarUbicacionCantidadHasta(rqr) {
        if (this.ms && this.movimientoValido()) {
            const movimiento = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__.ObjectUtils.getObjectCopy(this.currentMovimiento);
            movimiento.CodBodegaDesde = this.desde.CodBodegaDesde;
            movimiento.UbicacionDesde = this.desde.Ubicacion;
            if (!movimiento.key) { //nuevo
                movimiento.key = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__.StringUtils.getUnicKey();
                this.ms.movimientos.push(movimiento);
            }
            else { //actualizar
                var index = this.ms.movimientos.findIndex(p => p.key == movimiento.key);
                this.ms.movimientos[index] = movimiento;
            }
            this.cancelEditUbicacionCantHasta(rqr);
        }
    }
    cancelEditUbicacionCantHasta(rqr) {
        this.currentMovimiento = {};
        this.editingMovimiento = false;
        rqr.clearQr();
    }
    editUbicacionCantidadHasta(key) {
        var index = this.ms.movimientos.findIndex(p => p.key == key);
        this.currentMovimiento = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__.ObjectUtils.getObjectCopy(this.ms.movimientos[index]);
        this.editingMovimiento = true;
        this.seleccionarDesde(this.currentMovimiento.UbicacionDesde);
    }
    seleccionarDesde(ubicacion) {
        if (this.ubicacionesYDetArticulo && this.ubicacionesYDetArticulo.UbicacionesCantidad && this.ubicacionesYDetArticulo.UbicacionesCantidad.length > 0) {
            this.desde = this.ubicacionesYDetArticulo.UbicacionesCantidad.filter(p => p.Ubicacion == ubicacion)[0];
        }
    }
    deseaBorrar(key) {
        this.presentActionSheet(key);
    }
    presentActionSheet(key) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            if (!key)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            console.log('delete');
                            this.deleteUbicacionCantidadHasta(key);
                        }
                    }, {
                        text: 'Cancelar',
                        icon: 'close',
                        role: 'cancel',
                        handler: () => { }
                    }]
            });
            yield actionSheet.present();
        });
    }
    deleteUbicacionCantidadHasta(key) {
        console.log(key);
        var index = this.ms.movimientos.findIndex(p => p.key == key);
        console.log(index);
        this.ms.movimientos.splice(index, 1);
    }
    getCantEnOtrasUbicaciones() {
        var ms = 0;
        if (this.ms && this.ms.movimientos && this.currentMovimiento) {
            this.ms.movimientos.forEach(uch => {
                if (uch.key != this.currentMovimiento.key)
                    ms += uch.Cantidad;
            });
        }
        return ms;
    }
    valid() {
        if (!this.ms.Lote) {
            this.show("Lote Requerido!!");
            return false;
        }
        if (!this.ms.CodArticulo) {
            this.show("Artículo Requerido!!");
            return false;
        }
        if (!this.ms.movimientos) {
            this.show("Debe registrar algún movimiento!!");
            return false;
        }
        if (!this.ms || !this.ms.movimientos || this.ms.movimientos.length == 0) {
            this.show("Debe registrar al menos un movimiento");
        }
        return true;
    }
    ubicacionCantDesdeChange(e) {
        const uc = e.detail.value;
        console.log(uc);
        if (uc && uc.CantUbicacion)
            this.currentMovimiento.Cantidad = uc.CantUbicacion;
        if (uc && uc.Ubicacion) {
            const matriz = uc.Ubicacion.split('-');
            if (matriz)
                this.desde.CodBodegaDesde = matriz[0];
        }
    }
    clearLote() {
        console.log('clear');
        this.ubicacionesYDetArticulo = {};
        this.desde = {};
    }
    transferir() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.ms);
            if (!this.valid()) {
                return;
            }
            this.ms.Responsable = this.userService.currentUser.Nombre;
            console.log(this.ms);
            var me = yield this.getContenidoUbicacionDestino();
            console.log(me);
            if (me) {
                this.preguntarTransferir(me.cantidad, me.articulo, me.ubicacion);
            }
            else {
                this.confirmarTransferencia();
            }
        });
    }
    getContenidoUbicacionDestino() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            if (!this.ms.movimientos || this.ms.movimientos.length == 0)
                return null;
            for (let mov of this.ms.movimientos) {
                var me = yield this.bodegaService.getContenidoUbicacion(mov.UbicacionHasta);
                if (me && me.Items && me.Items.length > 0) {
                    var item = me.Items[0];
                    return {
                        articulo: item.Articulo,
                        cantidad: item.Cantidad + ' ' + item.UnidadMedida,
                        ubicacion: mov.UbicacionHasta
                    };
                }
            }
            return null;
        });
    }
    confirmarTransferencia() {
        this.transfiriendo = true;
        this.bodegaService.transferirEntreUbicaciones(this.ms).subscribe(me => {
            this.transfiriendo = false;
            if (me) {
                if (me.Error) {
                    this.show("Error: " + me.Error);
                }
                else {
                    const msg = "Transferencia Exitosa ver en SAP registro TS Num: " + me.DocNum;
                    this.show(msg);
                    this.userService.log(msg);
                    this.ms = {};
                    this.ubicacionesYDetArticulo = {};
                    this.desde = {};
                }
            }
            else {
                this.show("ups... algo salió mal");
            }
        }, error => {
            this.transfiriendo = false;
            if (error)
                this.show(error.message);
            else {
                this.show("Error relacionado con la red o el servicio de TS");
            }
        });
    }
    preguntarTransferir(cantidad, articulo, ubicacion) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            if (!articulo || !ubicacion)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Ya existe ' + cantidad + ' de ' + articulo + ' en la ubicación ' + ubicacion + '. Está seguro de transferir a este destino?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Transferir',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            this.confirmarTransferencia();
                        }
                    }, {
                        text: 'Cancel',
                        icon: 'close',
                        role: 'cancel',
                        handler: () => { }
                    }]
            });
            yield actionSheet.present();
        });
    }
};
MoverArticuloPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.ActionSheetController },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_4__.UserServices }
];
MoverArticuloPage.propDecorators = {
    input: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_10__.ViewChild, args: ["qrArticulo",] }]
};
MoverArticuloPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Component)({
        selector: 'app-mover-articulo',
        template: _mover_articulo_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_mover_articulo_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], MoverArticuloPage);



/***/ }),

/***/ 53134:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo/mover-articulo.page.scss?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

module.exports = ".error {\n  color: red;\n  font-size: 12px;\n}\n\n.tablaResumen {\n  padding-top: 20px;\n  padding-bottom: 10px;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  font-size: 12px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\nion-radio {\n  width: 30px;\n  height: 30px;\n}\n\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\n\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\n\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\n\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1vdmVyLWFydGljdWxvLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLFVBQUE7RUFDQSxlQUFBO0FBQ0o7O0FBQ0E7RUFDSSxpQkFBQTtFQUNBLG9CQUFBO0FBRUo7O0FBQUE7RUFDSSxpQkFBQTtFQUNBLGVBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0FBR0o7O0FBREE7RUFDSSxlQUFBO0VBQ0EsNkJBQUE7QUFJSjs7QUFGQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQUtKOztBQUZBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0FBS0o7O0FBSEE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFNSjs7QUFKQTtFQUNJLFdBQUE7RUFDQSxZQUFBO0FBT0o7O0FBSkU7RUFDRSxrQkFBQTtFQUNBLHNCQUFBO0FBT0o7O0FBSkU7RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBT0o7O0FBSkU7RUFDRSxtQkFBQTtFQUNBLHlCQUFBO0FBT0o7O0FBSkU7RUFDRSxVQUFBO0VBQ0EsWUFBQTtFQUVBLDZCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUVBLHdCQUFBO0FBS0oiLCJmaWxlIjoibW92ZXItYXJ0aWN1bG8ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmVycm9ye1xyXG4gICAgY29sb3I6IHJlZDtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxufVxyXG4udGFibGFSZXN1bWVue1xyXG4gICAgcGFkZGluZy10b3A6MjBweDtcclxuICAgIHBhZGRpbmctYm90dG9tOjEwcHg7XHJcbn1cclxuLnRhYmxhUmVzdW1lbiB0YWJsZXtcclxuICAgIHBhZGRpbmctdG9wOiAyMHB4O1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxuICAgIGJvcmRlci1yaWdodDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4udGFibGFSZXN1bWVuIHRoZWFke1xyXG4gICAgZm9udC1zaXplOiAxMHB4O1xyXG4gICAgYm9yZGVyLXRvcDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4udGFibGFSZXN1bWVuIHRye1xyXG4gICAgZm9udC1zaXplOiAxMHB4O1xyXG4gICAgYm9yZGVyLXRvcDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG5cclxuLnRhYmxhUmVzdW1lbiB0aHtcclxuICAgIHBhZGRpbmctbGVmdDogNXB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xyXG4gICAgYm9yZGVyLWxlZnQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XHJcbn1cclxuLnRhYmxhUmVzdW1lbiB0ZHtcclxuICAgIHBhZGRpbmctbGVmdDogNXB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xyXG4gICAgYm9yZGVyLWxlZnQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XHJcbn1cclxuaW9uLXJhZGlvIHtcclxuICAgIHdpZHRoOiAzMHB4O1xyXG4gICAgaGVpZ2h0OiAzMHB4O1xyXG4gIH1cclxuICBcclxuICBpb24tcmFkaW86OnBhcnQoY29udGFpbmVyKSB7XHJcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjZGRkO1xyXG4gIH1cclxuICBcclxuICBpb24tcmFkaW86OnBhcnQobWFyaykge1xyXG4gICAgYmFja2dyb3VuZDogbm9uZTtcclxuICAgIHRyYW5zaXRpb246IG5vbmU7XHJcbiAgICB0cmFuc2Zvcm06IG5vbmU7XHJcbiAgICBib3JkZXItcmFkaXVzOiAwO1xyXG4gIH1cclxuICBcclxuICBpb24tcmFkaW8ucmFkaW8tY2hlY2tlZDo6cGFydChjb250YWluZXIpIHtcclxuICAgIGJhY2tncm91bmQ6ICM2ODE1ZWM7XHJcbiAgICBib3JkZXItY29sb3I6IHRyYW5zcGFyZW50O1xyXG4gIH1cclxuICBcclxuICBpb24tcmFkaW8ucmFkaW8tY2hlY2tlZDo6cGFydChtYXJrKSB7XHJcbiAgICB3aWR0aDogNnB4O1xyXG4gICAgaGVpZ2h0OiAxMHB4O1xyXG4gIFxyXG4gICAgYm9yZGVyLXdpZHRoOiAwcHggMnB4IDJweCAwcHg7XHJcbiAgICBib3JkZXItc3R5bGU6IHNvbGlkO1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjZmZmO1xyXG4gIFxyXG4gICAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xyXG4gIH1cclxuIl19 */";

/***/ }),

/***/ 50841:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo/mover-articulo.page.html?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-read-qr label=\"QR Lote de Articulo\"  [(valor)]=\"ms.Lote\" tipo=\"lote\" \r\n    (valorChange)=\"loteArticuloChange($event)\" (valorClear)=\"clearLote()\"></app-read-qr>\r\n  <div *ngIf=\"cargando\">Cargando...</div>\r\n  <ion-list *ngIf=\"ubicacionesYDetArticulo.CodArticulo\">\r\n    <ion-item-divider color=\"primary\">Info del Lote:</ion-item-divider>\r\n    <ion-item>\r\n      <ion-label>Cod. Articulo</ion-label>\r\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.CodArticulo}}</ion-note>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label>Articulo</ion-label>\r\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.Articulo}}</ion-note>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label>Lote</ion-label>\r\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.Lote}}</ion-note>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label>Unidad</ion-label>\r\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.UnidadMedida}}</ion-note>\r\n    </ion-item>\r\n    <ion-item-divider color=\"secondary\">Mover de:</ion-item-divider>\r\n    <ion-list *ngIf=\"ubicacionesYDetArticulo.UbicacionesCantidad\">\r\n      <ion-radio-group [(ngModel)]=\"desde\" (ionChange)=\"ubicacionCantDesdeChange($event)\">\r\n        <ion-list-header>\r\n          <ion-label>\r\n            Seleccione la ubicación de donde quiere transferir el artículo:\r\n          </ion-label>\r\n        </ion-list-header>\r\n        <ion-item *ngFor=\"let uc of ubicacionesYDetArticulo.UbicacionesCantidad\">\r\n          <ion-label>{{uc.Ubicacion}}<br>({{uc.CantUbicacion}} {{ubicacionesYDetArticulo.UnidadMedida}})</ion-label>\r\n          <ion-radio [value]=\"uc\"></ion-radio>\r\n        </ion-item>\r\n      </ion-radio-group>\r\n    </ion-list>\r\n  </ion-list>\r\n  <ion-list *ngIf=\"desde && desde.Ubicacion\">\r\n    <ion-item-divider color=\"secondary\">Mover a:</ion-item-divider>\r\n    <ion-item>\r\n      <ion-label position=\"floating\">Cant. a mover ({{ubicacionesYDetArticulo.UnidadMedida}})</ion-label>\r\n      <ion-input type=\"number\" [(ngModel)]=\"currentMovimiento.Cantidad\"></ion-input>\r\n    </ion-item>\r\n    <app-read-qr \r\n        #rqr\r\n        label=\"Ubicación Destino\" \r\n        tipo=\"ubicacion\" \r\n        requiereCambioBodega=\"true\"\r\n        [(valor)]=\"currentMovimiento.UbicacionHasta\"\r\n        [(codBodegaSeleccionada)]=\"currentMovimiento.CodBodegaHasta\">\r\n    </app-read-qr>\r\n    <!-- agregar ubicacion cantidad -->\r\n    <ion-list style=\"text-align: center;\" *ngIf=\"currentMovimiento\">\r\n      <ion-button fill=\"clear\" *ngIf=\"!this.editingMovimiento\" (click)=\"guardarUbicacionCantidadHasta(rqr);\" >Agregar</ion-button>\r\n      <ion-button fill=\"clear\" *ngIf=\"this.editingMovimiento\" (click)=\"guardarUbicacionCantidadHasta(rqr);\" >Aceptar</ion-button>\r\n      <ion-button fill=\"clear\" (click)=\"cancelEditUbicacionCantHasta(rqr);\" >Cancelar</ion-button>\r\n    </ion-list>\r\n    <div class=\"tablaResumen\" *ngIf=\"this.ms.movimientos && this.ms.movimientos.length>0\">\r\n      <table  align=\"center\">\r\n        <thead>\r\n          <th>Bodega Desde</th>\r\n          <th>Ubicación Desde</th>\r\n          <th>Cantidad</th>\r\n          <th>Bodega Hasta</th>\r\n          <th>Ubicación Hasta</th>\r\n        </thead>\r\n        <tbody>\r\n          <tr *ngFor=\"let mov of this.ms.movimientos\">\r\n            <td>{{mov.CodBodegaDesde}}</td>\r\n            <td>{{mov.UbicacionDesde}}</td>\r\n            <td>{{mov.Cantidad}}</td>\r\n            <td>{{mov.CodBodegaHasta}}</td>\r\n            <td>{{mov.UbicacionHasta}}</td>\r\n            <td>\r\n              <ion-icon name=\"create\" style=\"color: green; zoom:2.0;\" (click)=\"editUbicacionCantidadHasta(mov.key)\"></ion-icon>\r\n            </td>\r\n            <td *ngIf=\"!this.editingAL && !pedidoGuardado\">\r\n              <ion-icon name=\"trash\" style=\"color: red; zoom:2.0;\" (click)=\"deseaBorrar(mov.key)\"></ion-icon>\r\n            </td>\r\n          </tr>\r\n        </tbody>\r\n      </table>\r\n    </div>\r\n   \r\n    <!--transferir-->\r\n    <ion-button expand=\"block\" *ngIf=\"!transfiriendo\" (click)=\"transferir()\">Transferir</ion-button>\r\n    <ion-button expand=\"block\"  disabled *ngIf=\"transfiriendo\">\r\n      <ion-spinner  name=\"crescent\"></ion-spinner> Transfiriendo...\r\n    </ion-button>\r\n  </ion-list>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_bodega_mover-articulo_mover-articulo-routing_module_ts.js.map