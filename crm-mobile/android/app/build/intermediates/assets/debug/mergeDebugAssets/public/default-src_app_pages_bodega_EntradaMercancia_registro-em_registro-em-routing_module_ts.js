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
        console.log(lote, 'esMAT');
        if (lote && lote.CodArticulo && lote.EsMateriaPrima) { //se parametriza desde el servidor
            return true;
        }
        return false;
    }
    asignacionLoteValida(lote) {
        if (!this.datosEnCamposRequeridos(lote))
            return false;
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

module.exports = "span {\n  color: #3880ff;\n  padding-left: 5px;\n}\n\nb {\n  padding-right: 5px;\n}\n\n.tablaResumen {\n  padding-top: 20px;\n  padding-bottom: 10px;\n}\n\n.tablaResumen table {\n  padding-top: 20px;\n  font-size: 12px;\n  border-bottom: solid 1px #ccc8c8;\n  border-right: solid 1px #ccc8c8;\n}\n\n.tablaResumen thead {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen tr {\n  font-size: 10px;\n  border-top: solid 1px #ccc8c8;\n}\n\n.tablaResumen th {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.tablaResumen td {\n  padding-left: 5px;\n  padding-right: 5px;\n  border-left: solid 1px #ccc8c8;\n}\n\n.error {\n  color: red;\n  font-size: 12px;\n  padding-left: 15px;\n}\n\nion-modal {\n  --height: 90%;\n  --border-radius: 16px;\n  --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);\n}\n\nion-modal::part(backdrop) {\n  background: #d1d5db;\n  opacity: 1;\n}\n\nion-modal ion-toolbar {\n  --background: rgb(14 116 144);\n  --color: white;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlZ2lzdHJvLWVtLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGNBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0ksa0JBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0Esb0JBQUE7QUFHSjs7QUFEQTtFQUNJLGlCQUFBO0VBQ0EsZUFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7QUFJSjs7QUFGQTtFQUNJLGVBQUE7RUFDQSw2QkFBQTtBQUtKOztBQUhBO0VBQ0ksZUFBQTtFQUNBLDZCQUFBO0FBTUo7O0FBSEE7RUFDSSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFNSjs7QUFKQTtFQUNJLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSw4QkFBQTtBQU9KOztBQUxBO0VBQ0ksVUFBQTtFQUNBLGVBQUE7RUFDQSxrQkFBQTtBQVFKOztBQU5BO0VBQ0MsYUFBQTtFQUNBLHFCQUFBO0VBQ0EsZ0ZBQUE7QUFTRDs7QUFOQTtFQUNDLG1CQUFBO0VBQ0EsVUFBQTtBQVNEOztBQU5BO0VBQ0MsNkJBQUE7RUFDQSxjQUFBO0FBU0QiLCJmaWxlIjoicmVnaXN0cm8tZW0ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsic3BhbntcclxuICAgIGNvbG9yOiAjMzg4MGZmO1xyXG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbn1cclxuYntcclxuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcclxufVxyXG4udGFibGFSZXN1bWVue1xyXG4gICAgcGFkZGluZy10b3A6MjBweDtcclxuICAgIHBhZGRpbmctYm90dG9tOjEwcHg7XHJcbn1cclxuLnRhYmxhUmVzdW1lbiB0YWJsZXtcclxuICAgIHBhZGRpbmctdG9wOiAyMHB4O1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgYm9yZGVyLWJvdHRvbTogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxuICAgIGJvcmRlci1yaWdodDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4udGFibGFSZXN1bWVuIHRoZWFke1xyXG4gICAgZm9udC1zaXplOiAxMHB4O1xyXG4gICAgYm9yZGVyLXRvcDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG4udGFibGFSZXN1bWVuIHRye1xyXG4gICAgZm9udC1zaXplOiAxMHB4O1xyXG4gICAgYm9yZGVyLXRvcDogc29saWQgMXB4IHJnYigyMDQsIDIwMCwgMjAwKTtcclxufVxyXG5cclxuLnRhYmxhUmVzdW1lbiB0aHtcclxuICAgIHBhZGRpbmctbGVmdDogNXB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xyXG4gICAgYm9yZGVyLWxlZnQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XHJcbn1cclxuLnRhYmxhUmVzdW1lbiB0ZHtcclxuICAgIHBhZGRpbmctbGVmdDogNXB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogNXB4O1xyXG4gICAgYm9yZGVyLWxlZnQ6IHNvbGlkIDFweCByZ2IoMjA0LCAyMDAsIDIwMCk7XHJcbn1cclxuLmVycm9ye1xyXG4gICAgY29sb3I6IHJlZDtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgIHBhZGRpbmctbGVmdDogMTVweDtcclxufVxyXG5pb24tbW9kYWwge1xyXG4gLS1oZWlnaHQ6IDkwJTtcclxuIC0tYm9yZGVyLXJhZGl1czogMTZweDtcclxuIC0tYm94LXNoYWRvdzogMCAxMHB4IDE1cHggLTNweCByZ2IoMCAwIDAgLyAwLjEpLCAwIDRweCA2cHggLTRweCByZ2IoMCAwIDAgLyAwLjEpO1xyXG59XHJcblxyXG5pb24tbW9kYWw6OnBhcnQoYmFja2Ryb3ApIHtcclxuIGJhY2tncm91bmQ6IHJnYmEoMjA5LCAyMTMsIDIxOSk7XHJcbiBvcGFjaXR5OiAxO1xyXG59XHJcblxyXG5pb24tbW9kYWwgaW9uLXRvb2xiYXIge1xyXG4gLS1iYWNrZ3JvdW5kOiByZ2IoMTQgMTE2IDE0NCk7XHJcbiAtLWNvbG9yOiB3aGl0ZTtcclxufSJdfQ== */";

/***/ }),

/***/ 61271:
/*!********************************************************************************************!*\
  !*** ./src/app/pages/bodega/EntradaMercancia/registro-em/registro-em.page.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content class=\"ion-padding\">\r\n  <ion-list>\r\n    <ion-item color=\"secondary\">\r\n      <b>{{this.documento.proveedor}}</b>\r\n    </ion-item>\r\n    <ion-item>\r\n      <b>Num Documento:</b>{{this.documento.DocNumOrigen}}\r\n    </ion-item>\r\n    <ion-item>\r\n      <b>Fecha:</b>{{this.documento.Fecha}} \r\n    </ion-item>\r\n    <ion-item *ngIf=\"this.documento.DocNumEntradaMercancia\" style=\"color: green;\">\r\n      <b>Nro. Entrada Mercancía:</b>{{this.documento.DocNumEntradaMercancia}}\r\n    </ion-item>\r\n  </ion-list>\r\n  <ion-item-divider color=\"secondary\">Artículos:</ion-item-divider>\r\n  <ion-accordion-group #acArticulos>\r\n    <ion-accordion *ngFor=\"let l of this.documento.Lineas\"  [value]=\"l.CodArticulo\">\r\n      <ion-item slot=\"header\" color=\"light\" style=\"font-size: 14px;\">\r\n        ({{l.CodArticulo}}) {{l.Articulo}}\r\n      </ion-item>\r\n      <ion-list slot=\"content\" class=\"contenedorPedido\" >\r\n        <div *ngIf=\"!documentoGuardado\">\r\n          <ion-item>\r\n            <b>Cantidad Pedida ({{l.UnidadMedida}}):</b>{{l.CantidadPedido}}\r\n          </ion-item>\r\n          <ion-item>\r\n            <b>Cantidad Pendiente ({{l.UnidadMedida}}):</b>{{l.CantidadPendiente}}\r\n          </ion-item>\r\n          <ion-item-divider color=\"tertiary\">Info Lote(s) (1 ó +):</ion-item-divider>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Fabricante:</ion-label>\r\n            <ion-input [(ngModel)]=\"asignacionLote.Fabricante\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorFabricante\">{{errorFabricante}}</span>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">LoteFabricante (*):</ion-label>\r\n            <ion-input [(ngModel)]=\"asignacionLote.LoteFabricante\" (ionChange)=\"loteFabChange($event)\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorLoteFabricante\">{{errorLoteFabricante}}</span>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Cantidad ({{l.UnidadMedida}}):</ion-label>\r\n            <ion-input type=\"number\" [(ngModel)]=\"asignacionLote.Cantidad\" (ionChange)=\"cantidadChange($event, l, acArticulos.value)\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorCantidad\">{{errorCantidad}}</span>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Num Bultos:</ion-label>\r\n            <ion-input type=\"number\" [(ngModel)]=\"asignacionLote.Bultos\"></ion-input>\r\n          </ion-item>\r\n          <span class=\"error\" *ngIf=\"errorBultos\">{{errorBultos}}</span>\r\n          <app-date label=\"Fecha Fabricación (*)\" [(dateValue)]=\"asignacionLote.FechaFabricacion\" (onChange)=\"fechaFabChange($event, l, acArticulos.value)\"></app-date>\r\n          <span class=\"error\" *ngIf=\"errorFechaFab\">{{errorFechaFab}}</span>\r\n          <app-date label=\"Fecha Vencimiento (*)\" [(dateValue)]=\"asignacionLote.FechaVencimiento\" (onChange)=\"fechaVenChange($event, l, acArticulos.value)\"></app-date>\r\n          <span class=\"error\" *ngIf=\"errorFechaVen\">{{errorFechaVen}}</span>\r\n          <app-date label=\"Fecha Retest\" [(dateValue)]=\"asignacionLote.FechaRetest\" (onChange)=\"fechaRetestChange($event, l, acArticulos.value)\"></app-date>\r\n          <span class=\"error\" *ngIf=\"errorFechaRetest\">{{errorFechaRetest}}</span>\r\n          <ion-item-divider color=\"success\">Ingresar a:</ion-item-divider>\r\n          <app-read-qr \r\n            label=\"Ubicación Destino\" \r\n            [(valor)]=\"asignacionLote.Ubicacion\" \r\n            tipo=\"ubicacion\" \r\n            requiereCambioBodega=\"true\"\r\n            (valorClear)=\"clearUbicacionHasta()\" >\r\n          </app-read-qr>\r\n          <span style=\"padding-left: 15px;\" class=\"error\" *ngIf=\"errorUbicacionDestino\">\r\n            * {{errorUbicacionDestino}}\r\n          </span>\r\n        </div>\r\n        \r\n        \r\n        <ion-list style=\"text-align: center;\" *ngIf=\"!guardandoEnSap && !documentoGuardado \">\r\n          <ion-button fill=\"clear\" *ngIf=\"!this.editingAL\" (click)=\"guardarAsignacionLote(l);\" >Agregar</ion-button>\r\n          <ion-button fill=\"clear\" *ngIf=\"this.editingAL\" (click)=\"guardarAsignacionLote(l);\" >Aceptar</ion-button>\r\n          <ion-button fill=\"clear\" *ngIf=\"this.editingAL\" (click)=\"cancelar(l);\" >Cancelar</ion-button>\r\n        </ion-list>\r\n        <div class=\"tablaResumen\" *ngIf=\"l.AsignacionesLote.length>0\">\r\n          <table  align=\"center\">\r\n            <thead>\r\n              <th *ngIf=\"documentoGuardado\">Lote JB</th>\r\n              <th>Lote Fab</th>\r\n              <th>Cant</th>\r\n              <th>Fec Fab</th>\r\n              <th>Fec Ven</th>\r\n              <th>Fec Ret</th>\r\n              <th>Ubicacion</th>\r\n            </thead>\r\n            <tbody>\r\n              <tr *ngFor=\"let al of l.AsignacionesLote\">\r\n                <td *ngIf=\"documentoGuardado\" style=\"color: green;\">{{al.Lote}}</td>\r\n                <td>{{al.LoteFabricante}}</td>\r\n                <td>{{al.Cantidad}}</td>\r\n                <td>{{al.FechaFabricacion?al.FechaFabricacion.substring(0,10):''}}</td>\r\n                <td>{{al.FechaVencimiento?al.FechaVencimiento.substring(0,10):''}}</td>\r\n                <td>{{al.FechaRetest?al.FechaRetest.substring(0,10):''}}</td>\r\n                <td>{{al.Ubicacion}}</td>\r\n                <td>\r\n                  <div *ngIf=\"!documentoGuardado\">\r\n                    <ion-icon name=\"create\" style=\"color: green; zoom:2.0;\" (click)=\"editAsignacionLote(l, al.id)\"></ion-icon>\r\n                  </div>\r\n                  <div *ngIf=\"!documentoGuardado\">\r\n                    <ion-icon name=\"trash\" style=\"color: red; zoom:2.0;\" (click)=\"deseaBorrar(l,al.id)\"></ion-icon>\r\n                  </div>\r\n                  <div *ngIf=\"documentoGuardado\">\r\n                    <ion-icon name=\"print-outline\" style=\"color: rgb(63, 102, 221); zoom:2.0;\" (click)=\"printQr(l, al)\"></ion-icon>\r\n                  </div>\r\n                </td>\r\n              </tr>\r\n            </tbody>\r\n          </table>\r\n        </div>\r\n      </ion-list>\r\n    </ion-accordion>\r\n  </ion-accordion-group>\r\n  <ion-item>\r\n    <ion-textarea [(ngModel)]=\"documento.Comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\r\n  </ion-item>\r\n  <div *ngIf=\"!documentoGuardado\">\r\n    <ion-button expand=\"block\" (click)=\"registrarEnSap()\" *ngIf=\"!guardandoEnSap\">Registrar en SAP</ion-button>\r\n    <ion-button expand=\"block\" (click)=\"registrarEnSap()\" disabled *ngIf=\"guardandoEnSap\">\r\n      <ion-spinner  name=\"crescent\"></ion-spinner> Guardando...\r\n    </ion-button>\r\n  </div>\r\n  <ion-modal [isOpen]=\"mostrarQr\">\r\n    <ng-template>\r\n      <ion-content>\r\n        <ion-toolbar>\r\n          <ion-title>QR - Artículos</ion-title>\r\n          <ion-buttons slot=\"end\">\r\n            <ion-button color=\"light\" (click)=\"closeModalQr()\">Cerrar</ion-button>\r\n          </ion-buttons>\r\n        </ion-toolbar>\r\n        <app-print-qr-em [data]=\"currentAsignacionLote\"></app-print-qr-em>\r\n      </ion-content>\r\n    </ng-template>\r\n  </ion-modal>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_bodega_EntradaMercancia_registro-em_registro-em-routing_module_ts.js.map