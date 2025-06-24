"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_pages_bodega_EntradaMercancia_registro-em_registro-em-routing_module_ts"],{

/***/ 30077:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/registro-em/registro-em-routing.module.ts ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroEMPageRoutingModule": () => (/* binding */ RegistroEMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _registro_em_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-em.page */ 51571);




const routes = [
    {
        path: '',
        component: _registro_em_page__WEBPACK_IMPORTED_MODULE_0__.RegistroEMPage
    }
];
let RegistroEMPageRoutingModule = class RegistroEMPageRoutingModule {
};
RegistroEMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RegistroEMPageRoutingModule);



/***/ }),

/***/ 51571:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/registro-em/registro-em.page.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroEMPage": () => (/* binding */ RegistroEMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _registro_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-em.page.html?ngResource */ 61271);
/* harmony import */ var _registro_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./registro-em.page.scss?ngResource */ 14976);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/bodegaServices */ 39369);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);













let RegistroEMPage = class RegistroEMPage extends _basePage__WEBPACK_IMPORTED_MODULE_8__.BasePage {
    constructor(ac, actionSheetController, headerService, bodegaService, catalogService, route, userservice) {
        super(ac);
        this.actionSheetController = actionSheetController;
        this.headerService = headerService;
        this.bodegaService = bodegaService;
        this.catalogService = catalogService;
        this.route = route;
        this.userservice = userservice;
        this.editingAL = false;
        this.guardandoEnSap = false;
        this.documentoGuardado = false;
        this.mostrarQr = false;
        this.currentAsignacionLote = {};
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'catalogProveedoresEM') {
                this.sincronizarCatalogo('catalogProveedores'); //en la pagina del listado de proveedores con pedidos, se actualiza
            }
        });
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/registroEm') {
                this.iniciarPedido();
            }
        });
        this.iniciarPedido();
    }
    iniciarPedido() {
        this.documento = src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices.currentSolicitudEM;
        console.log(this.documento);
        this.documento.Lineas.forEach(l => {
            l.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_7__.StringUtils.getUnicKey();
            //se inicializan los lotes
            l.AsignacionesLote = [];
        });
        this.iniciarAsignacionLote();
        this.documentoGuardado = false;
    }
    iniciarAsignacionLote() {
        this.asignacionLote = {};
    }
    ngOnInit() { }
    guardarAsignacionLote(linea) {
        console.log(linea);
        if (!this.asignacionLoteValida(linea)) {
            this.show("Por favor corriga los errores de registro antes de agregar!!");
            return;
        }
        this.documento.Lineas.forEach(l => {
            if (l.id == linea.id) { // si corresponde al articulo a editarse
                let esNuevo = false;
                if (!this.asignacionLote.id) {
                    esNuevo = true;
                    this.asignacionLote.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_7__.StringUtils.getUnicKey();
                }
                l.CantidadPendiente -= this.asignacionLote.Cantidad;
                if (esNuevo)
                    l.AsignacionesLote.push(this.asignacionLote);
                else {
                    var index = l.AsignacionesLote.findIndex(al => al.id == this.asignacionLote.id);
                    l.AsignacionesLote[index] = this.asignacionLote;
                    this.editingAL = false;
                }
                this.iniciarAsignacionLote();
            }
        });
    }
    cancelar(linea) {
        this.editingAL = false;
        linea.CantidadPendiente -= this.asignacionLote.Cantidad;
        this.iniciarAsignacionLote();
    }
    clearUbicacionHasta() {
        this.errorUbicacionDestino = null;
    }
    editAsignacionLote(linea, idAsignacionLote) {
        this.editingAL = true;
        this.setAsignacionLote(linea, idAsignacionLote);
        linea.CantidadPendiente += this.asignacionLote.Cantidad;
    }
    setAsignacionLote(linea, idAsignacionLote) {
        var tmpAL = linea.AsignacionesLote.find(al => al.id == idAsignacionLote);
        this.asignacionLote = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_6__.ObjectUtils.getObjectCopy(tmpAL);
    }
    printQr(linea, al) {
        this.mostrarQr = true;
        this.currentAsignacionLote = al;
        this.currentAsignacionLote.CodArticulo = linea.CodArticulo;
        this.currentAsignacionLote.Articulo = linea.Articulo;
        this.currentAsignacionLote.UnidadMedida = linea.UnidadMedida;
        this.currentAsignacionLote.FechaFabricacion = this.getFechaLegible(this.currentAsignacionLote.FechaFabricacion);
        this.currentAsignacionLote.FechaVencimiento = this.getFechaLegible(this.currentAsignacionLote.FechaVencimiento);
        this.currentAsignacionLote.FechaRetest = this.getFechaLegible(this.currentAsignacionLote.FechaRetest);
        this.mostrarQr = true;
    }
    getFechaLegible(fecha) {
        if (fecha && fecha.length >= 10) {
            fecha = fecha.substring(0, 10);
        }
        return fecha;
    }
    closeModalQr() {
        this.mostrarQr = false;
    }
    deseaBorrar(linea, idAsignacionLote) {
        this.presentActionSheet(linea, idAsignacionLote);
    }
    presentActionSheet(linea, idAsignacionLote) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            if (!linea)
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
                            this.deleteAsignacionLote(linea, idAsignacionLote);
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
    deleteAsignacionLote(linea, idAsignacionLote) {
        console.log(idAsignacionLote);
        console.log(linea);
        if (linea && linea.AsignacionesLote && linea.AsignacionesLote.length > 0) {
            const index = linea.AsignacionesLote.findIndex(al => al.id == idAsignacionLote);
            console.log(index);
            const al = linea.AsignacionesLote[index];
            console.log(al);
            linea.AsignacionesLote.splice(index, 1);
            linea.CantidadPendiente += al.Cantidad;
            this.iniciarAsignacionLote();
        }
    }
    loteFabChange(e) {
        this.errorLoteFabricante = null;
    }
    cantidadChange(e, linea, codArticulo) {
        if (linea.CodArticulo != codArticulo)
            return;
        this.errorCantidad = null;
        const cantidad = e.detail.value;
        if (cantidad > linea.CantidadPendiente) {
            this.errorCantidad = "* La cantidad a ingresar no puede ser mayor que la pendiente";
        }
    }
    fechaFabChange(e, linea, codArticulo) {
        if (linea.CodArticulo != codArticulo)
            return;
        this.errorFechaFab = null;
        const hoy = this.getHoy();
        if (e.date > hoy) {
            this.errorFechaFab = "* La Fecha de fabricación no puede ser mayor a hoy";
        }
    }
    fechaVenChange(e, linea, codArticulo) {
        if (linea.CodArticulo != codArticulo)
            return;
        this.errorFechaVen = null;
        if (this.asignacionLote.FechaFabricacion > e.dateValue) {
            this.errorFechaVen = "* La Fecha de Vencimiento debe ser mayor a la de Fabricación";
        }
    }
    fechaRetestChange(e, linea, codArticulo) {
        if (linea.CodArticulo != codArticulo)
            return;
        this.errorFechaRetest = null;
        if (this.asignacionLote.FechaVencimiento > e.dateValue) {
            this.errorFechaRetest = "* La Fecha de Retest debe ser mayor a la de Vencimiento";
        }
    }
    datosEnCamposRequeridos(lote) {
        console.log(lote);
        this.errorFabricante = null;
        this.errorLoteFabricante = null;
        this.errorCantidad = null;
        this.errorBultos = null;
        this.errorFechaFab = null;
        this.errorFechaVen = null;
        this.errorUbicacionDestino = null;
        if (!this.asignacionLote.Fabricante) {
            this.errorFabricante = "* El Farbricante es requerido";
            return false;
        }
        if (!this.asignacionLote.LoteFabricante) {
            this.errorLoteFabricante = "* El Lote del Farbricante es requerido";
            return false;
        }
        if (!this.asignacionLote.Cantidad || this.asignacionLote.Cantidad < 0) {
            this.errorCantidad = "* La Cantidad debe se un valor superior a cero";
            return false;
        }
        if (!this.asignacionLote.Bultos || this.asignacionLote.Bultos < 1) {
            this.errorBultos = "* La Cantidad de bultos debe se un valor superior a cero";
            return false;
        }
        if (this.esMateriaPrima(lote) && !this.asignacionLote.FechaFabricacion) {
            this.errorFechaFab = "* La Fecha de Fabricación es requerida";
            return false;
        }
        if (new Date(this.asignacionLote.FechaFabricacion) > new Date(src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_7__.StringUtils.getCurrentDate())) {
            this.errorFechaFab = "* La Fecha de Fabricación no puede ser superior a la fecha actual!!";
            return false;
        }
        if (this.esMateriaPrima(lote)) {
            if (!this.asignacionLote.FechaVencimiento && !this.asignacionLote.FechaRetest) {
                this.errorFechaVen = "* La Fecha de Vencimiento o Retest es requerida para meterias primas!!";
                return false;
            }
            if (!this.asignacionLote.FechaRetest && new Date(this.asignacionLote.FechaFabricacion) > new Date(this.asignacionLote.FechaVencimiento)) {
                this.errorFechaVen = "* La Fecha de Vencimiento debe ser mayor a la de Fabricación";
                return false;
            }
            if (!this.asignacionLote.FechaVencimiento && new Date(this.asignacionLote.FechaFabricacion) > new Date(this.asignacionLote.FechaRetest)) {
                this.errorFechaRetest = "* La Fecha de Retest debe ser mayor a la de Fabricación";
                return false;
            }
        }
        if (!this.asignacionLote.Ubicacion) {
            this.errorUbicacionDestino = "La ubicación es requerida!!";
            return false;
        }
        return true;
    }
    esMateriaPrima(lote) {
        //console.log(lote,'esMAT');
        if (lote && lote.CodArticulo && lote.EsMateriaPrima) { //se parametriza desde el servidor
            return true;
        }
        return false;
    }
    registroDuplicado(linea) {
        console.log(linea);
        console.log(this.asignacionLote);
        //es el primer registro a insertarse
        if (!linea.AsignacionesLote || linea.AsignacionesLote.length == 0)
            return false;
        let registros = linea.AsignacionesLote.filter(al => this.asignacionLote.Fabricante == al.Fabricante
            && this.asignacionLote.LoteFabricante == al.LoteFabricante
            && this.asignacionLote.Ubicacion == al.Ubicacion);
        console.log(registros);
        if (registros && registros.length > 0) {
            this.show("El lote " + this.asignacionLote.LoteFabricante + " ya se encuentra registrado en al ubicación: " + this.asignacionLote.Ubicacion);
            return true;
        }
        return false;
    }
    asignacionLoteValida(linea) {
        if (!this.datosEnCamposRequeridos(linea))
            return false;
        if (this.registroDuplicado(linea)) {
            return false;
        }
        if (this.errorCantidad)
            return false;
        if (this.errorFechaFab)
            return false;
        if (this.errorFechaVen)
            return false;
        if (this.errorFechaRetest)
            return false;
        return true;
    }
    getHoy() {
        var hoy = new Date();
        hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
        return hoy;
    }
    validoParaRegistrarEnSap() {
        // si tiene al menos una asignacion lote
        for (let l of this.documento.Lineas) {
            if (l.AsignacionesLote && l.AsignacionesLote.length > 0)
                return true;
        }
        this.show('Por lo menos debe ingresar un artículo del pedido!!');
        return false;
    }
    tieneCantidadesPendientes() {
        for (let linea of this.documento.Lineas) {
            if (linea.CantidadPendiente > 0)
                return true;
        }
        return false;
    }
    sincronizarCatalogo(catalogName) {
        this.catalogService.syncCatalog(catalogName, [catalogName]);
    }
    registrarEnSap() {
        if (!this.validoParaRegistrarEnSap())
            return;
        console.log(this.documento);
        this.guardandoEnSap = true;
        this.bodegaService.guardarEntradaMercanciaPorCompra(this.documento).subscribe(me => {
            this.guardandoEnSap = false;
            console.log(me);
            if (me) {
                if (me.Error)
                    this.show(me.Error);
                else {
                    this.documento = me;
                    this.bodegaService.entradaMercanciaCompraSave.next(this.tieneCantidadesPendientes()); //para que se actualice los pedidos y proveedores en la pagina anterior
                    this.sincronizarCatalogo('catalogProveedoresEM');
                    const msg = "Se Ingresó la mercancía en SAP correctamente con el numero: " + me.DocNumEntradaMercancia;
                    this.show(msg);
                    this.userservice.log(msg);
                    this.documentoGuardado = true;
                    this.editingAL = false;
                }
            }
        }, error => {
            this.guardandoEnSap = false;
            if (error && error.message)
                this.show(error.message);
            else
                this.show('error de conexión');
        });
    }
};
RegistroEMPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ActionSheetController },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__.HeaderServices },
    { type: src_app_services_bodegaServices__WEBPACK_IMPORTED_MODULE_2__.BodegaServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__.UserServices }
];
RegistroEMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
        selector: 'app-registro-em',
        template: _registro_em_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_registro_em_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RegistroEMPage);



/***/ }),

/***/ 14976:
/*!********************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/registro-em/registro-em.page.scss?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = "b {\n  padding-right: 5px;\n}\n\n.tablaResumen {\n  padding-top: 20px;\n  padding-bottom: 10px;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  font-size: 12px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.error {\n  color: red;\n  font-size: 12px;\n  padding-left: 15px;\n}\n\nion-modal {\n  --height: 90%;\n  --border-radius: 16px;\n  --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\n}\n\nion-modal::part(backdrop) {\n  background: #d1d5db;\n  opacity: 1;\n}\n\nion-modal ion-toolbar {\n  --background: rgb(14 116 144);\n  --color: white;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlZ2lzdHJvLWVtLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQTtFQUNJLGtCQUFBO0FBQUo7O0FBRUE7RUFDSSxpQkFBQTtFQUNBLG9CQUFBO0FBQ0o7O0FBQ0E7RUFDSSxpQkFBQTtFQUNBLGVBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0FBRUo7O0FBQUE7RUFDSSxlQUFBO0VBQ0EsNkJBQUE7QUFHSjs7QUFEQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQUlKOztBQURBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtFQUNBLDhCQUFBO0FBSUo7O0FBRkE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFLSjs7QUFIQTtFQUNJLFVBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7QUFNSjs7QUFKQTtFQUNDLGFBQUE7RUFDQSxxQkFBQTtFQUNBLGdGQUFBO0FBT0Q7O0FBSkE7RUFDQyxtQkFBQTtFQUNBLFVBQUE7QUFPRDs7QUFKQTtFQUNDLDZCQUFBO0VBQ0EsY0FBQTtBQU9EIiwiZmlsZSI6InJlZ2lzdHJvLWVtLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxyXG5ie1xyXG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xyXG59XHJcbi50YWJsYVJlc3VtZW57XHJcbiAgICBwYWRkaW5nLXRvcDoyMHB4O1xyXG4gICAgcGFkZGluZy1ib3R0b206MTBweDtcclxufVxyXG4udGFibGFSZXN1bWVuIHRhYmxle1xyXG4gICAgcGFkZGluZy10b3A6IDIwcHg7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICBib3JkZXItYm90dG9tOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG4gICAgYm9yZGVyLXJpZ2h0OiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG59XHJcbi50YWJsYVJlc3VtZW4gdGhlYWR7XHJcbiAgICBmb250LXNpemU6IDEwcHg7XHJcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG59XHJcbi50YWJsYVJlc3VtZW4gdHJ7XHJcbiAgICBmb250LXNpemU6IDEwcHg7XHJcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDIwNCwgMjAwLCAyMDApO1xyXG59XHJcblxyXG4udGFibGFSZXN1bWVuIHRoe1xyXG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XHJcbiAgICBib3JkZXItbGVmdDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4udGFibGFSZXN1bWVuIHRke1xyXG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XHJcbiAgICBib3JkZXItbGVmdDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4uZXJyb3J7XHJcbiAgICBjb2xvcjogcmVkO1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxNXB4O1xyXG59XHJcbmlvbi1tb2RhbCB7XHJcbiAtLWhlaWdodDogOTAlO1xyXG4gLS1ib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gLS1ib3gtc2hhZG93OiAwIDEwcHggMTVweCAtM3B4IHJnYigwIDAgMCAvIDAuMSksIDAgNHB4IDZweCAtNHB4IHJnYigwIDAgMCAvIDAuMSk7XHJcbn1cclxuXHJcbmlvbi1tb2RhbDo6cGFydChiYWNrZHJvcCkge1xyXG4gYmFja2dyb3VuZDogcmdiYSgyMDksIDIxMywgMjE5KTtcclxuIG9wYWNpdHk6IDE7XHJcbn1cclxuXHJcbmlvbi1tb2RhbCBpb24tdG9vbGJhciB7XHJcbiAtLWJhY2tncm91bmQ6IHJnYigxNCAxMTYgMTQ0KTtcclxuIC0tY29sb3I6IHdoaXRlO1xyXG59Il19 */";

/***/ }),

/***/ 61271:
/*!********************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/registro-em/registro-em.page.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content class=\"ion-padding\">\r\n  <ion-list>\r\n    <ion-item color=\"secondary\">\r\n      <b>{{this.documento.proveedor}}</b>\r\n    </ion-item>\r\n    <ion-item>\r\n      <b>Num Documento:</b>{{this.documento.DocNumOrigen}}\r\n    </ion-item>\r\n    <ion-item>\r\n      <b>Fecha:</b>{{this.documento.Fecha}} \r\n    </ion-item>\r\n    <ion-item *ngIf=\"this.documento.DocNumEntradaMercancia\" style=\"color: green;\">\r\n      <b>Nro. Entrada Mercancía:</b>{{this.documento.DocNumEntradaMercancia}}\r\n    </ion-item>\r\n  </ion-list>\r\n  <ion-item-divider color=\"secondary\">Artículos:</ion-item-divider>\r\n  <ion-accordion-group #acArticulos>\r\n    <ion-accordion *ngFor=\"let l of this.documento.Lineas\"  [value]=\"l.CodArticulo\">\r\n      <ion-item slot=\"header\" color=\"light\" style=\"font-size: 14px;\">\r\n        ({{l.CodArticulo}}) {{l.Articulo}}\r\n      </ion-item>\r\n      <ion-list slot=\"content\" class=\"contenedorPedido\" >\r\n        <div *ngIf=\"!documentoGuardado\">\r\n          <ion-item>\r\n            <b>Cantidad Pedida ({{l.UnidadMedida}}):</b>{{l.CantidadPedido}}\r\n          </ion-item>\r\n          <ion-item>\r\n            <b>Cantidad Pendiente ({{l.UnidadMedida}}):</b>{{l.CantidadPendiente}}\r\n          </ion-item>\r\n          <ion-item-divider color=\"tertiary\">Info Lote(s) (1 ó +):</ion-item-divider>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Fabricante:</ion-label>\r\n            <ion-input [(ngModel)]=\"asignacionLote.Fabricante\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorFabricante\">{{errorFabricante}}</span>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">LoteFabricante (*):</ion-label>\r\n            <ion-input [(ngModel)]=\"asignacionLote.LoteFabricante\" (ionChange)=\"loteFabChange($event)\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorLoteFabricante\">{{errorLoteFabricante}}</span>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Cantidad ({{l.UnidadMedida}}):</ion-label>\r\n            <ion-input type=\"number\" [(ngModel)]=\"asignacionLote.Cantidad\" (ionChange)=\"cantidadChange($event, l, acArticulos.value)\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorCantidad\">{{errorCantidad}}</span>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Num Bultos:</ion-label>\r\n            <ion-input type=\"number\" [(ngModel)]=\"asignacionLote.Bultos\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorBultos\">{{errorBultos}}</span>\r\n          <app-date label=\"Fecha Fabricación (*)\" [(dateValue)]=\"asignacionLote.FechaFabricacion\" (onChange)=\"fechaFabChange($event, l, acArticulos.value)\"></app-date>\r\n          <span class=\"error\" *ngIf=\"errorFechaFab\">{{errorFechaFab}}</span>\r\n          <app-date label=\"Fecha Vencimiento (*)\" [(dateValue)]=\"asignacionLote.FechaVencimiento\" (onChange)=\"fechaVenChange($event, l, acArticulos.value)\"></app-date>\r\n          <span class=\"error\" *ngIf=\"errorFechaVen\">{{errorFechaVen}}</span>\r\n          <app-date label=\"Fecha Retest\" [(dateValue)]=\"asignacionLote.FechaRetest\" (onChange)=\"fechaRetestChange($event, l, acArticulos.value)\"></app-date>\r\n          <span class=\"error\" *ngIf=\"errorFechaRetest\">{{errorFechaRetest}}</span>\r\n          <ion-item-divider color=\"success\">Ingresar a:</ion-item-divider>\r\n          <app-read-qr \r\n            label=\"Ubicación Destino\" \r\n            [(valor)]=\"asignacionLote.Ubicacion\" \r\n            tipo=\"ubicacion\" \r\n            requiereCambioBodega=\"true\"\r\n            (valorClear)=\"clearUbicacionHasta()\" >\r\n          </app-read-qr>\r\n          <span style=\"padding-left: 15px;\" class=\"error\" *ngIf=\"errorUbicacionDestino\">\r\n            * {{errorUbicacionDestino}}\r\n          </span>\r\n        </div>\r\n        <ion-list style=\"text-align: center;\" *ngIf=\"!guardandoEnSap && !documentoGuardado \">\r\n          <ion-button fill=\"clear\" *ngIf=\"!this.editingAL\" (click)=\"guardarAsignacionLote(l);\" >Agregar</ion-button>\r\n          <ion-button fill=\"clear\" *ngIf=\"this.editingAL\" (click)=\"guardarAsignacionLote(l);\" >Aceptar</ion-button>\r\n          <ion-button fill=\"clear\" *ngIf=\"this.editingAL\" (click)=\"cancelar(l);\" >Cancelar</ion-button>\r\n        </ion-list>\r\n        <div *ngIf=\"l.AsignacionesLote.length>0\">\r\n          <ion-item *ngFor=\"let al of l.AsignacionesLote\">\r\n            <div style=\"width: 100%;\">\r\n              <p *ngIf=\"documentoGuardado\">\r\n                <b>Lote JB:</b> <span style=\"color: green;\">{{al.Lote}}</span>\r\n              </p>\r\n              <p>\r\n                <b>Fabricante:</b> {{al.Fabricante}}\r\n              </p>\r\n              <p>\r\n                <b>Lote Fabricante:</b> {{al.LoteFabricante}}\r\n              </p>\r\n              <p>\r\n                <b>Cant:</b> {{al.Cantidad}}\r\n              </p>\r\n              <p>\r\n                <b>Fec Fab:</b> {{al.FechaFabricacion?al.FechaFabricacion.substring(0,10):''}}\r\n              </p>\r\n              <p>\r\n                <b>Fec Ven:</b> {{al.FechaVencimiento?al.FechaVencimiento.substring(0,10):''}}\r\n              </p>\r\n              <p>\r\n                <b>Fec Ret:</b> {{al.FechaRetest?al.FechaRetest.substring(0,10):''}}\r\n              </p>\r\n              <p>\r\n                <b>Ubicacion:</b> {{al.Ubicacion}}\r\n              </p>\r\n              <div style=\"text-align: center;\">\r\n                <ion-button *ngIf=\"!documentoGuardado\" fill=\"outline\" color=\"success\" (click)=\"editAsignacionLote(l, al.id)\">Editar</ion-button>  \r\n                <ion-button *ngIf=\"!documentoGuardado\" fill=\"outline\" color=\"danger\" (click)=\"deseaBorrar(l, al.id)\">Eliminar</ion-button>  \r\n                <ion-button *ngIf=\"documentoGuardado\" fill=\"outline\">\r\n                  <ion-icon name=\"print-outline\" style=\"color: rgb(63, 102, 221); zoom:2.0;\" (click)=\"printQr(l, al)\"></ion-icon>\r\n                  Imprimir Qr\r\n                </ion-button>\r\n              </div>\r\n            </div>\r\n          </ion-item>\r\n        </div>\r\n      </ion-list>\r\n    </ion-accordion>\r\n  </ion-accordion-group>\r\n  <ion-item>\r\n    <ion-textarea [(ngModel)]=\"documento.Comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\r\n  </ion-item>\r\n  <div *ngIf=\"!documentoGuardado\">\r\n    <ion-button expand=\"block\" (click)=\"registrarEnSap()\" *ngIf=\"!guardandoEnSap\">Registrar en SAP</ion-button>\r\n    <ion-button expand=\"block\" (click)=\"registrarEnSap()\" disabled *ngIf=\"guardandoEnSap\">\r\n      <ion-spinner  name=\"crescent\"></ion-spinner> Guardando...\r\n    </ion-button>\r\n  </div>\r\n  <ion-modal [isOpen]=\"mostrarQr\">\r\n    <ng-template>\r\n      <ion-content>\r\n        <ion-toolbar>\r\n          <ion-title>QR - Artículos</ion-title>\r\n          <ion-buttons slot=\"end\">\r\n            <ion-button color=\"light\" (click)=\"closeModalQr()\">Cerrar</ion-button>\r\n          </ion-buttons>\r\n        </ion-toolbar>\r\n        <app-print-qr-em [data]=\"currentAsignacionLote\"></app-print-qr-em>\r\n      </ion-content>\r\n    </ng-template>\r\n  </ion-modal>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_bodega_EntradaMercancia_registro-em_registro-em-routing_module_ts.js.map