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
    // Todos los lotes que empiezan por H corresponden a Producto Terminado (PT).
    // Para estos lotes se requiere registrar la cantidad de bultos a transferir hacia SAP (OWTR.U_CantBultos).
    esLoteProductoTerminado() {
        var _a, _b;
        const rawLote = ((_a = this.ubicacionesYDetArticulo) === null || _a === void 0 ? void 0 : _a.Lote) || ((_b = this.ms) === null || _b === void 0 ? void 0 : _b.Lote) || '';
        const lote = rawLote.split('&')[0].trim();
        return lote.toUpperCase().startsWith('H');
    }
    soloEnteros(e) {
        const charCode = (e.which) ? e.which : e.keyCode;
        // Solo permitir números del 0 al 9 (códigos ASCII 48 a 57). Bloquear punto, coma, signos, etc.
        if (charCode < 48 || charCode > 57) {
            e.preventDefault();
            return false;
        }
        return true;
    }
    cantBultosChange(e) {
        if (this.currentMovimiento && this.currentMovimiento.CantidadBultos !== undefined && this.currentMovimiento.CantidadBultos !== null && this.currentMovimiento.CantidadBultos !== '') {
            const valorStr = this.currentMovimiento.CantidadBultos.toString();
            if (valorStr.includes('.') || valorStr.includes(',')) {
                this.currentMovimiento.CantidadBultos = parseInt(valorStr, 10) || null;
            }
        }
    }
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
        // Validación de bultos para Producto Terminado (lotes que empiezan por H)
        if (this.esLoteProductoTerminado()) {
            if (this.currentMovimiento.CantidadBultos === undefined || this.currentMovimiento.CantidadBultos === null || this.currentMovimiento.CantidadBultos === '') {
                this.show("Debe registrar la cantidad de bultos para el lote de Producto Terminado!!");
                return false;
            }
            const bultos = Number(this.currentMovimiento.CantidadBultos);
            if (bultos <= 0) {
                this.show("La cantidad de bultos para el lote de Producto Terminado debe ser > 0 !!");
                return false;
            }
            if (!Number.isInteger(bultos)) {
                this.show("La cantidad de bultos debe ser un número entero!!");
                return false;
            }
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
            // Para lotes de Producto Terminado (lotes 'H'), se guarda la cantidad de bultos para OWTR.U_CantBultos
            if (this.esLoteProductoTerminado()) {
                const bultos = parseInt(this.currentMovimiento.CantidadBultos, 10) || 0;
                movimiento.CantidadBultos = bultos;
                movimiento.U_CantBultos = bultos;
            }
            else {
                delete movimiento.CantidadBultos;
                delete movimiento.U_CantBultos;
            }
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
            return false;
        }
        // Verificación de bultos para lotes de Producto Terminado (lotes 'H')
        if (this.esLoteProductoTerminado()) {
            for (let m of this.ms.movimientos) {
                const bultos = Number(m.CantidadBultos);
                if (!bultos || bultos <= 0) {
                    this.show("Todos los movimientos para lotes de Producto Terminado (lotes 'H') deben tener Cantidad de Bultos > 0!!");
                    return false;
                }
                if (!Number.isInteger(bultos)) {
                    this.show("Todos los movimientos para lotes de Producto Terminado (lotes 'H') deben tener Cantidad de Bultos entera!!");
                    return false;
                }
            }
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
        this.currentMovimiento = {};
        if (this.ms) {
            this.ms.movimientos = [];
            delete this.ms.U_CantBultos;
            delete this.ms.CantidadBultos;
        }
    }
    transferir() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.ms);
            if (!this.valid()) {
                return;
            }
            this.ms.Responsable = this.userService.currentUser.Nombre;
            // Para lotes de Producto Terminado (lotes 'H'), se totalizan los bultos para la cabecera OWTR (U_CantBultos)
            if (this.esLoteProductoTerminado()) {
                const totalBultos = this.ms.movimientos.reduce((sum, m) => sum + (Number(m.CantidadBultos) || 0), 0);
                this.ms.U_CantBultos = totalBultos;
                this.ms.CantidadBultos = totalBultos;
            }
            else {
                delete this.ms.U_CantBultos;
                delete this.ms.CantidadBultos;
            }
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
                    this.currentMovimiento = {};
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

module.exports = ".error {\n  color: red;\n  font-size: 12px;\n}\n\n.tablaResumen {\n  padding-top: 20px;\n  padding-bottom: 10px;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  font-size: 12px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\nion-radio {\n  width: 30px;\n  height: 30px;\n}\n\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\n\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\n\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\n\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1vdmVyLWFydGljdWxvLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLFVBQUE7RUFDQSxlQUFBO0FBQ0o7O0FBQ0E7RUFDSSxpQkFBQTtFQUNBLG9CQUFBO0FBRUo7O0FBQUE7RUFDSSxpQkFBQTtFQUNBLGVBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0FBR0o7O0FBREE7RUFDSSxlQUFBO0VBQ0EsNkJBQUE7QUFJSjs7QUFGQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQUtKOztBQUZBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0FBS0o7O0FBSEE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFNSjs7QUFKQTtFQUNJLFdBQUE7RUFDQSxZQUFBO0FBT0o7O0FBSkU7RUFDRSxrQkFBQTtFQUNBLHNCQUFBO0FBT0o7O0FBSkU7RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBT0o7O0FBSkU7RUFDRSxtQkFBQTtFQUNBLHlCQUFBO0FBT0o7O0FBSkU7RUFDRSxVQUFBO0VBQ0EsWUFBQTtFQUVBLDZCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUVBLHdCQUFBO0FBS0oiLCJmaWxlIjoibW92ZXItYXJ0aWN1bG8ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmVycm9ye1xuICAgIGNvbG9yOiByZWQ7XG4gICAgZm9udC1zaXplOiAxMnB4O1xufVxuLnRhYmxhUmVzdW1lbntcbiAgICBwYWRkaW5nLXRvcDoyMHB4O1xuICAgIHBhZGRpbmctYm90dG9tOjEwcHg7XG59XG4udGFibGFSZXN1bWVuIHRhYmxle1xuICAgIHBhZGRpbmctdG9wOiAyMHB4O1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBib3JkZXItYm90dG9tOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xuICAgIGJvcmRlci1yaWdodDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbn1cbi50YWJsYVJlc3VtZW4gdGhlYWR7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICAgIGJvcmRlci10b3A6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XG59XG4udGFibGFSZXN1bWVuIHRye1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xufVxuXG4udGFibGFSZXN1bWVuIHRoe1xuICAgIHBhZGRpbmctbGVmdDogNXB4O1xuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcbiAgICBib3JkZXItbGVmdDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcbn1cbi50YWJsYVJlc3VtZW4gdGR7XG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xuICAgIGJvcmRlci1sZWZ0OiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xufVxuaW9uLXJhZGlvIHtcbiAgICB3aWR0aDogMzBweDtcbiAgICBoZWlnaHQ6IDMwcHg7XG4gIH1cbiAgXG4gIGlvbi1yYWRpbzo6cGFydChjb250YWluZXIpIHtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgI2RkZDtcbiAgfVxuICBcbiAgaW9uLXJhZGlvOjpwYXJ0KG1hcmspIHtcbiAgICBiYWNrZ3JvdW5kOiBub25lO1xuICAgIHRyYW5zaXRpb246IG5vbmU7XG4gICAgdHJhbnNmb3JtOiBub25lO1xuICAgIGJvcmRlci1yYWRpdXM6IDA7XG4gIH1cbiAgXG4gIGlvbi1yYWRpby5yYWRpby1jaGVja2VkOjpwYXJ0KGNvbnRhaW5lcikge1xuICAgIGJhY2tncm91bmQ6ICM2ODE1ZWM7XG4gICAgYm9yZGVyLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgfVxuICBcbiAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQobWFyaykge1xuICAgIHdpZHRoOiA2cHg7XG4gICAgaGVpZ2h0OiAxMHB4O1xuICBcbiAgICBib3JkZXItd2lkdGg6IDBweCAycHggMnB4IDBweDtcbiAgICBib3JkZXItc3R5bGU6IHNvbGlkO1xuICAgIGJvcmRlci1jb2xvcjogI2ZmZjtcbiAgXG4gICAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xuICB9XG4iXX0= */";

/***/ }),

/***/ 50841:
/*!*********************************************************************************!*\
  !*** ./src/app/pages/bodega/mover-articulo/mover-articulo.page.html?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <app-read-qr label=\"QR Lote de Articulo\"  [(valor)]=\"ms.Lote\" tipo=\"lote\" \n    (valorChange)=\"loteArticuloChange($event)\" (valorClear)=\"clearLote()\"></app-read-qr>\n  <div *ngIf=\"cargando\">Cargando...</div>\n  <ion-list *ngIf=\"ubicacionesYDetArticulo.CodArticulo\">\n    <ion-item-divider color=\"primary\">Info del Lote:</ion-item-divider>\n    <ion-item>\n      <ion-label>Cod. Articulo</ion-label>\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.CodArticulo}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Articulo</ion-label>\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.Articulo}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Lote</ion-label>\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.Lote}}</ion-note>\n    </ion-item>\n    <ion-item>\n      <ion-label>Unidad</ion-label>\n      <ion-note slot=\"end\">{{ubicacionesYDetArticulo.UnidadMedida}}</ion-note>\n    </ion-item>\n    <ion-item-divider color=\"secondary\">Mover de:</ion-item-divider>\n    <ion-list *ngIf=\"ubicacionesYDetArticulo.UbicacionesCantidad\">\n      <ion-radio-group [(ngModel)]=\"desde\" (ionChange)=\"ubicacionCantDesdeChange($event)\">\n        <ion-list-header>\n          <ion-label>\n            Seleccione la ubicación de donde quiere transferir el artículo:\n          </ion-label>\n        </ion-list-header>\n        <ion-item *ngFor=\"let uc of ubicacionesYDetArticulo.UbicacionesCantidad\">\n          <ion-label>{{uc.Ubicacion}}<br>({{uc.CantUbicacion}} {{ubicacionesYDetArticulo.UnidadMedida}})</ion-label>\n          <ion-radio [value]=\"uc\"></ion-radio>\n        </ion-item>\n      </ion-radio-group>\n    </ion-list>\n  </ion-list>\n  <ion-list *ngIf=\"desde && desde.Ubicacion\">\n    <ion-item-divider color=\"secondary\">Mover a:</ion-item-divider>\n    <ion-item>\n      <ion-label position=\"floating\">Cant. a mover ({{ubicacionesYDetArticulo.UnidadMedida}})</ion-label>\n      <ion-input type=\"number\" [(ngModel)]=\"currentMovimiento.Cantidad\"></ion-input>\n    </ion-item>\n    <ion-item *ngIf=\"esLoteProductoTerminado()\">\n      <ion-label position=\"floating\">Cant. Bultos</ion-label>\n      <ion-input \n        type=\"number\" \n        step=\"1\" \n        min=\"1\" \n        inputmode=\"numeric\" \n        pattern=\"[0-9]*\" \n        (keypress)=\"soloEnteros($event)\" \n        (ionChange)=\"cantBultosChange($event)\" \n        [(ngModel)]=\"currentMovimiento.CantidadBultos\">\n      </ion-input>\n    </ion-item>\n    <app-read-qr \n        #rqr\n        label=\"Ubicación Destino\" \n        tipo=\"ubicacion\" \n        requiereCambioBodega=\"true\"\n        [(valor)]=\"currentMovimiento.UbicacionHasta\"\n        [(codBodegaSeleccionada)]=\"currentMovimiento.CodBodegaHasta\">\n    </app-read-qr>\n    <!-- agregar ubicacion cantidad -->\n    <ion-list style=\"text-align: center;\" *ngIf=\"currentMovimiento\">\n      <ion-button fill=\"clear\" *ngIf=\"!this.editingMovimiento\" (click)=\"guardarUbicacionCantidadHasta(rqr);\" >Agregar</ion-button>\n      <ion-button fill=\"clear\" *ngIf=\"this.editingMovimiento\" (click)=\"guardarUbicacionCantidadHasta(rqr);\" >Aceptar</ion-button>\n      <ion-button fill=\"clear\" (click)=\"cancelEditUbicacionCantHasta(rqr);\" >Cancelar</ion-button>\n    </ion-list>\n    <div class=\"tablaResumen\" *ngIf=\"this.ms.movimientos && this.ms.movimientos.length>0\">\n      <table  align=\"center\">\n        <thead>\n          <th>Bodega Desde</th>\n          <th>Ubicación Desde</th>\n          <th>Cantidad</th>\n          <th *ngIf=\"esLoteProductoTerminado()\">Cant. Bultos</th>\n          <th>Bodega Hasta</th>\n          <th>Ubicación Hasta</th>\n        </thead>\n        <tbody>\n          <tr *ngFor=\"let mov of this.ms.movimientos\">\n            <td>{{mov.CodBodegaDesde}}</td>\n            <td>{{mov.UbicacionDesde}}</td>\n            <td>{{mov.Cantidad}}</td>\n            <td *ngIf=\"esLoteProductoTerminado()\">{{mov.CantidadBultos}}</td>\n            <td>{{mov.CodBodegaHasta}}</td>\n            <td>{{mov.UbicacionHasta}}</td>\n            <td>\n              <ion-icon name=\"create\" style=\"color: green; zoom:2.0;\" (click)=\"editUbicacionCantidadHasta(mov.key)\"></ion-icon>\n            </td>\n            <td *ngIf=\"!this.editingAL && !pedidoGuardado\">\n              <ion-icon name=\"trash\" style=\"color: red; zoom:2.0;\" (click)=\"deseaBorrar(mov.key)\"></ion-icon>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n   \n    <!--transferir-->\n    <ion-button expand=\"block\" *ngIf=\"!transfiriendo\" (click)=\"transferir()\">Transferir</ion-button>\n    <ion-button expand=\"block\"  disabled *ngIf=\"transfiriendo\">\n      <ion-spinner  name=\"crescent\"></ion-spinner> Transfiriendo...\n    </ion-button>\n  </ion-list>\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_bodega_mover-articulo_mover-articulo-routing_module_ts.js.map