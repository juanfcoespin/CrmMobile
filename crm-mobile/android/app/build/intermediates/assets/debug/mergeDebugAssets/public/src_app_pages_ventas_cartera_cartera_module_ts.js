"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_ventas_cartera_cartera_module_ts"],{

/***/ 92783:
/*!****************************************************************!*\
  !*** ./src/app/pages/ventas/cartera/cartera-routing.module.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraPageRoutingModule": () => (/* binding */ CarteraPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _cartera_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cartera.page */ 80264);




const routes = [
    {
        path: '',
        component: _cartera_page__WEBPACK_IMPORTED_MODULE_0__.CarteraPage
    },
];
let CarteraPageRoutingModule = class CarteraPageRoutingModule {
};
CarteraPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], CarteraPageRoutingModule);



/***/ }),

/***/ 82584:
/*!********************************************************!*\
  !*** ./src/app/pages/ventas/cartera/cartera.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraPageModule": () => (/* binding */ CarteraPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _cartera_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cartera-routing.module */ 92783);
/* harmony import */ var _cartera_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cartera.page */ 80264);
/* harmony import */ var src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/client-info/client-info.module */ 3842);
/* harmony import */ var src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/loading/loading.module */ 39017);
/* harmony import */ var src_app_components_pago_item_pago_item_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/pago-item/pago-item.module */ 89991);










let CarteraPageModule = class CarteraPageModule {
};
CarteraPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule,
            _cartera_routing_module__WEBPACK_IMPORTED_MODULE_0__.CarteraPageRoutingModule,
            src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_2__.ClientInfoModule,
            src_app_components_pago_item_pago_item_module__WEBPACK_IMPORTED_MODULE_4__.PagoItemModule,
            src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_3__.LoadingModule
        ],
        declarations: [_cartera_page__WEBPACK_IMPORTED_MODULE_1__.CarteraPage]
    })
], CarteraPageModule);



/***/ }),

/***/ 80264:
/*!******************************************************!*\
  !*** ./src/app/pages/ventas/cartera/cartera.page.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CarteraPage": () => (/* binding */ CarteraPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _cartera_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cartera.page.html?ngResource */ 7547);
/* harmony import */ var _cartera_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cartera.page.scss?ngResource */ 85881);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_carteraServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/carteraServices */ 3857);
/* harmony import */ var src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/pagoServices */ 67225);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/utils/numberUtils */ 35508);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);















let CarteraPage = class CarteraPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, catalogService, carteraService, storageService, clientService, pagoServices, notificationService, route, headerService) {
        super(ac);
        this.catalogService = catalogService;
        this.carteraService = carteraService;
        this.storageService = storageService;
        this.clientService = clientService;
        this.pagoServices = pagoServices;
        this.notificationService = notificationService;
        this.route = route;
        this.headerService = headerService;
        this.totalSaldoVencido = 0;
        this.porcentajesProntoPago = [];
        this.comunPorcentajesProntoPago = [];
        this.otrosPorcentajesProntoPago = [];
        this.facturasAPagar = [];
        this.docChecked = false;
        this.totalAPagar = 0;
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/cartera') {
                this.encerar();
                this.setCarteraByClient();
            }
        });
        this.setCarteraCatalog();
        carteraService.onCarteraClicked().subscribe(() => {
            this.setPago();
        });
        catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            console.log('cartera Updated');
            if (catalogName == 'cartera') {
                this.setCarteraCatalog();
                this.setCarteraByClient();
            }
        });
        notificationService.onItemCacheSaved().subscribe(() => {
            this.setCarteraByClient();
        });
    }
    ngOnInit() {
        this.setPorcentajeProntoPago();
        this.setPago();
    }
    encerar() {
        this.facturasAPagar = []; //encero las facturas a pagar cada que se cambia de usuario
        this.totalAPagar = 0;
    }
    setPorcentajeProntoPago() {
        /*
         los que tienen el valor isCommon en true aparecen como radio buttons
         los otros en el combo para escogerse como otro valor
        */
        const maxAllowedPercentage = 10;
        const porcentajesComunes = [5, 10];
        for (let i = 0; i <= maxAllowedPercentage; i++) {
            this.porcentajesProntoPago.push({
                label: i + '%',
                value: i,
                isCommon: porcentajesComunes.includes(i) ? true : false
            });
        }
        this.porcentajesProntoPago.push({
            label: 'Otro',
            value: -1,
            isCommon: true
        });
        this.comunPorcentajesProntoPago = this.porcentajesProntoPago.filter(p => p.isCommon);
        this.otrosPorcentajesProntoPago = this.porcentajesProntoPago.filter(p => !p.isCommon);
    }
    setPago() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            //para inicializar cartera con los pagos en cache si los hay
            let cachePagos = yield this.storageService.prepareGetObject2('pagos');
            if (cachePagos) {
                cachePagos.forEach(pago => {
                    if (this.clientService.selectedClient.id == pago.CodCliente) {
                        //this.pagoServices.pago=pago;
                    }
                });
            }
        });
    }
    habilitar(doc) {
        console.log(doc);
        if (!doc.comentarioCobroPorExcepcion) {
            if (doc.verComentarioCobroPorExcepcion) {
                this.show("Debe registrar un comentario de cobro por excepción para habilitar la factura!!");
                return;
            }
            doc.verComentarioCobroPorExcepcion = true;
            return;
        }
        doc.habilitado = true;
    }
    setCarteraCatalog() {
        let carteraObj = this.carteraService.getCarteraCatalog();
        this.carteraTotal = carteraObj.data;
        this.carteraDate = carteraObj.date;
    }
    setCarteraByClient() {
        console.log('Entro a cartera de cliente!!');
        this.mapCartera();
    }
    verProntoPago(doc) {
        console.log(doc);
        return true;
    }
    mapCartera() {
        //this.quitarPagosPorSincronizar();
        //ordena cartera por tipo de documento y rango
        this.cartera = this.carteraService.getCarteraByClient(this.carteraTotal, this.clientService.selectedClient.id);
        //console.log(this.cartera);
        this.cartera = this.carteraService.mapCartera(this.cartera);
        console.log(this.cartera);
        this.totalSaldoVencido = this.carteraService.getTotalSaldoVencido(this.cartera);
    }
    /*quitarPagosPorSincronizar(){
      this.notificationService.updateCartera(this.notificationService.pagos, false);
      console.log(this.notificationService.pagos);
    }*/
    showDocs(range) {
        range.showDocs = !range.showDocs;
    }
    transform(value) {
        return src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_7__.NumberUtils.transform(value);
    }
    docChek(doc) {
        console.log(doc);
        //para que facturaChecked solo se dispare con el checkbox no al dar click en range
        this.docChecked = true;
    }
    setTotalAPagar(docActual = null) {
        var tmpTotalAPagar = src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.getTotalAPagar(this.facturasAPagar);
        console.log(docActual);
        if (docActual && docActual.toPayMasProntoPago <= 0) {
            this.show("Debe seleccionar otro porcentaje!!, el resultado final a pagar es un valor negativo: " + docActual.toPayMasProntoPago);
            return;
        }
        this.totalAPagar = tmpTotalAPagar;
    }
    facturaChecked(event, ranges, rangeIndex, docIndex, typeDocIndex, rango) {
        if (!this.docChecked) { //cuando se da click en el rango por alguna rara razón entra a esta función
            console.log("entro check factura");
            return;
        }
        this.docChecked = false;
        let document = ranges[rangeIndex].docs[docIndex];
        //solo se puede registrar el pronto pago si la fecha de cobro es hasta 60 días
        document.verProntoPago = (rango && rango.range && rango.range.length > 0 && (rango.range.includes('30') || rango.range.includes('31')
            || rango.range.includes('60') || rango.range.toLowerCase().includes('corriente')));
        console.log(rango);
        console.log(document);
        if (ranges.length == 1 && ranges[0].docs.length == 1) { //si solo hay un documento y un solo rango
            console.log("si solo hay un documento y un solo rango");
            this.processPayDocument(document, null, null, document.selected);
            return;
        }
        let antDocument = this.getAntDocument(ranges, rangeIndex, docIndex);
        // si hay mas facturas en este rango (depende del docIndex)
        if (ranges[rangeIndex].docs.length > docIndex + 1) {
            console.log("si hay mas facturas en este rango (depende del docIndex)");
            let nextDocument = ranges[rangeIndex].docs[docIndex + 1];
            this.processPayDocument(document, antDocument, nextDocument, document.selected);
        }
        else {
            console.log("si hay otro rango");
            //si hay otro rango
            if (ranges.length > rangeIndex + 1) {
                console.log('checkPoint');
                let nextDocument = ranges[rangeIndex + 1].docs[0];
                this.processPayDocument(document, antDocument, nextDocument, document.selected);
            }
            //si no hay mas documentos despues del seleccionado
            if (ranges.length == rangeIndex + 1) {
                console.log('si no hay mas documentos despues del seleccionado');
                this.processPayDocument(document, antDocument, null, document.selected);
            }
        }
    }
    getAntDocument(ranges, rangeIndex, docIndex) {
        let antDocument = null;
        if (docIndex > 0)
            antDocument = ranges[rangeIndex].docs[docIndex - 1];
        else {
            if (docIndex == 0 && rangeIndex > 0) { //si es el primer documento y existe un rango anterior
                let antRangeDocuments = ranges[rangeIndex - 1].docs;
                antDocument = antRangeDocuments[antRangeDocuments.length - 1]; //el ultimo documento del anterior rango
            }
        }
        return antDocument;
    }
    processPayDocument(document, antDocument, nextDocument, selected) {
        // para chequear o deschequear el siguiente documento
        if (nextDocument) {
            nextDocument.habilitado = selected;
        }
        if (antDocument)
            antDocument.habilitado = !selected; //para evitar que lo deseleccionen
        if (document.tipoDocumento == "Factura" || document.tipoDocumento == "Cheque Protestado") {
            if (selected) {
                this.facturasAPagar.push(document);
            }
            else {
                //quito la factura
                this.facturasAPagar = this.facturasAPagar.filter(doc => doc.numDoc != document.numDoc);
            }
        }
        src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.facturasAPagar = this.facturasAPagar;
        this.setTotalAPagar();
    }
    registrarPago() {
        if (this.valid())
            this.route.navigateByUrl('tabs/pago');
    }
    valid() {
        for (let fact of this.facturasAPagar)
            if (fact.toPayMasProntoPago <= 0) {
                this.show("Debe seleccionar otro porcentaje de descuento pronto pago en la factura:" + fact.numDoc + "!!, el resultado final a pagar es un valor negativo: " + fact.toPayMasProntoPago);
                return false;
            }
        return true;
    }
};
CarteraPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_4__.CatalogServices },
    { type: src_app_services_carteraServices__WEBPACK_IMPORTED_MODULE_5__.CarteraServices },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_9__.StorageServices },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_2__.ClientServices },
    { type: src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_8__.NotificationServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_13__.Router },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_10__.HeaderServices }
];
CarteraPage = (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_14__.Component)({
        selector: 'app-cartera',
        template: _cartera_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_cartera_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], CarteraPage);



/***/ }),

/***/ 85881:
/*!*******************************************************************!*\
  !*** ./src/app/pages/ventas/cartera/cartera.page.scss?ngResource ***!
  \*******************************************************************/
/***/ ((module) => {

module.exports = ".nc {\n  font-size: 15px;\n  padding: 10px;\n  width: 100%;\n  background: #f5dddd;\n  color: #2e0101;\n}\n\n.totalSaldo {\n  color: red;\n  font-size: 26px;\n  text-align: right;\n  padding-right: 20px;\n}\n\n.descPP {\n  padding: 10px;\n  border: solid 1px #000;\n  border-radius: 10px;\n}\n\n.totalSaldo2 {\n  color: green;\n  font-size: 26px;\n  text-align: right;\n  padding-right: 20px;\n}\n\n.catalogDate {\n  font-size: 14px;\n  font-weight: lighter;\n  color: black;\n  text-align: right;\n  padding-right: 20px;\n}\n\n#contenedor {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n}\n\n.docType {\n  padding-left: 20px;\n  padding-top: 20px;\n  color: #052663;\n}\n\n.range {\n  font-size: 18px;\n  text-align: left;\n}\n\n.doc {\n  font-size: 14px;\n}\n\n.saldo {\n  font-size: 14px;\n  color: #d30f4a;\n  font-weight: bold;\n}\n\n.docEnfasis {\n  color: #052663;\n  font-weight: normal;\n}\n\n.docEnfasis2 {\n  font-size: 14px;\n  color: #771e83;\n  font-weight: normal;\n}\n\n.rangeDivider {\n  border-bottom: solid 1px #fff;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNhcnRlcmEucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZUFBQTtFQUNBLGFBQUE7RUFDQSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0FBQ0o7O0FBQ0E7RUFDSSxVQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUFFSjs7QUFBQTtFQUNJLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0FBR0o7O0FBREE7RUFDSSxZQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUFJSjs7QUFGQTtFQUNJLGVBQUE7RUFDQSxvQkFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FBS0o7O0FBSEE7RUFDSSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0FBTUo7O0FBSEE7RUFDSSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsY0FBQTtBQU1KOztBQUpBO0VBQ0ksZUFBQTtFQUNBLGdCQUFBO0FBT0o7O0FBTEE7RUFDSSxlQUFBO0FBUUo7O0FBTkE7RUFDSSxlQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0FBU0o7O0FBUEE7RUFDSSxjQUFBO0VBQ0EsbUJBQUE7QUFVSjs7QUFSQTtFQUNJLGVBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7QUFXSjs7QUFUQTtFQUNJLDZCQUFBO0FBWUoiLCJmaWxlIjoiY2FydGVyYS5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubmN7XG4gICAgZm9udC1zaXplOiAxNXB4O1xuICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgYmFja2dyb3VuZDogcmdiKDI0NSwgMjIxLCAyMjEpO1xuICAgIGNvbG9yOiByZ2IoNDYsIDEsIDEpO1xufVxuLnRvdGFsU2FsZG97XG4gICAgY29sb3I6IHJlZDtcbiAgICBmb250LXNpemU6IDI2cHg7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7IFxuICAgIHBhZGRpbmctcmlnaHQ6IDIwcHg7XG59XG4uZGVzY1BQe1xuICAgIHBhZGRpbmc6MTBweDsgXG4gICAgYm9yZGVyOiBzb2xpZCAxcHggIzAwMDtcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xufVxuLnRvdGFsU2FsZG8ye1xuICAgIGNvbG9yOiBncmVlbjtcbiAgICBmb250LXNpemU6IDI2cHg7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7IFxuICAgIHBhZGRpbmctcmlnaHQ6IDIwcHg7XG59XG4uY2F0YWxvZ0RhdGV7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xuICAgIGNvbG9yOiBibGFjaztcbiAgICB0ZXh0LWFsaWduOiByaWdodDsgXG4gICAgcGFkZGluZy1yaWdodDogMjBweDtcbn1cbiNjb250ZW5lZG9yIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gICAgZmxleC13cmFwOiB3cmFwO1xufVxuXG4uZG9jVHlwZXtcbiAgICBwYWRkaW5nLWxlZnQ6IDIwcHg7IFxuICAgIHBhZGRpbmctdG9wOjIwcHg7XG4gICAgY29sb3I6IHJnYig1LCAzOCwgOTkpO1xufVxuLnJhbmdle1xuICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xufVxuLmRvY3tcbiAgICBmb250LXNpemU6IDE0cHg7XG59XG4uc2FsZG97XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGNvbG9yOiByZ2IoMjExLCAxNSwgNzQpO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLmRvY0VuZmFzaXN7XG4gICAgY29sb3I6IHJnYig1LCAzOCwgOTkpO1xuICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG59XG4uZG9jRW5mYXNpczJ7XG4gICAgZm9udC1zaXplOiAxNHB4O1xuICAgIGNvbG9yOiByZ2IoMTE5LCAzMCwgMTMxKTtcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xufVxuLnJhbmdlRGl2aWRlcntcbiAgICBib3JkZXItYm90dG9tOiBzb2xpZCAxcHggI2ZmZjtcbn0iXX0= */";

/***/ }),

/***/ 7547:
/*!*******************************************************************!*\
  !*** ./src/app/pages/ventas/cartera/cartera.page.html?ngResource ***!
  \*******************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <div style=\"padding-top:20px\">\n    <app-client-info [client]=\"clientService.selectedClient\"></app-client-info>\n  </div>\n  <ion-label>\n    <h3 [class]=\"totalSaldoVencido>0 ? 'totalSaldo' : 'totalSaldo2'\">Cartera: USD {{transform(totalSaldoVencido.toFixed(2))}}</h3>\n    <p class=\"catalogDate\">Fecha Cartera: {{carteraDate}} </p>\n    <br>\n    <h3 class=\"totalSaldo2\">A pagar: USD {{transform(totalAPagar.toFixed(2))}}</h3>\n  </ion-label>\n  <ion-button *ngIf=\"totalAPagar>0\"\n    expand=\"block\"\n     (click)=\"registrarPago();\">Registrar Pago</ion-button>\n  <ion-item-group *ngFor=\"let item of cartera; let typeDocIndex = index\" [attr.data-index]=\"typeDocIndex\">\n    <ion-label>\n      <h1 class=\"docType\">\n        <span><u>{{(item.docType=='Nota Credito')?'Notas de Crédito':item.docType}}</u>:</span>\n        <span *ngIf=\"item.docType=='Factura' || item.docType=='Cheque Protestado'\"><br><h2>Seleccione el documento a pagar:</h2></span>\n      </h1>\n    </ion-label>\n    <ion-item-group *ngFor=\"let r of item.ranges; let rangeIndex = index\" [attr.data-index]=\"rangeIndex\">\n      <ion-item-divider *ngIf=\"item.docType=='Factura' || item.docType=='Cheque Protestado'\" class=\"rangeDivider\" (click)=\"showDocs(r)\">\n        <table width=\"100%\">\n          <tr>\n            <td width=\"100%\">\n              <ion-label>\n                <h2 class=\"range\">{{r.range}} (USD {{transform(r.totalRange.toFixed(2))}}  -  {{((r.totalRange/totalSaldoVencido)*100).toFixed(2)}} %)</h2>\n              </ion-label>\n            </td>\n            <td>\n              <ion-icon [name]=\"(!r.showDocs)?'chevron-down-outline':'chevron-up-outline'\"></ion-icon>\n            </td>\n          </tr>\n        </table>\n      </ion-item-divider>\n      <!-- para poder ocultar los documentos por rango -->\n      <div *ngIf=\"r.showDocs\">\n        <div *ngFor=\"let doc of r.docs ; let docIndex = index\" [attr.data-index]=\"docIndex\">\n          <div style=\"text-align: center;\">\n            <ion-button *ngIf=\"!doc.habilitado && doc.tipoDocumento!='Saldo a Favor'\" fill=\"outline\" (click)=\"habilitar(doc)\">Habilitar</ion-button>\n            <ion-item *ngIf=\"doc.verComentarioCobroPorExcepcion\" >\n              <ion-textarea placeholder=\"Comentario de cobro por excepción\" [(ngModel)] =\"doc.comentarioCobroPorExcepcion\"></ion-textarea>\n            </ion-item>\n          </div>\n          <ion-item disabled=\"{{!doc.habilitado}}\">\n            <div id=\"contenedor\" >\n              <table>\n                <tr>\n                  <td style=\"vertical-align: top;\">\n                    <ion-checkbox \n                      *ngIf=\"item.docType=='Factura' || item.docType=='Cheque Protestado'\"\n                      [(ngModel)] =\"doc.selected\" \n                      (click)=\"docChek(doc)\" \n                      (ionChange)=\"facturaChecked($event,item.ranges, rangeIndex, docIndex, typeDocIndex, r)\">\n                    </ion-checkbox>\n                  </td>\n                  <td>\n                    <app-pago-item [doc]=\"doc\"></app-pago-item>      \n                  </td>\n                </tr>\n              </table>\n              <!-- Descuento Pronto Pago -->\n              <div style=\" padding:10px;\">\n                <div *ngIf=\"doc.verProntoPago\" class=\"descPP\">\n                  <span><b>% Descuento Pronto Pago:</b></span>\n                  <ion-radio-group [(ngModel)] =\"doc.porcentajeProntoPago\" (ionChange)=\"setTotalAPagar(doc)\">\n                    <ion-list lines=\"none\" id=\"contenedor\">\n                      <ion-item *ngFor=\"let porcentaje of comunPorcentajesProntoPago\" style=\"--inner-padding-end: 0 !important;\"  >\n                        <ion-radio value=\"{{porcentaje.value}}\"></ion-radio>\n                        <ion-label>{{porcentaje.label}}</ion-label>\n                      </ion-item>\n                    </ion-list>\n                  </ion-radio-group>\n                  <!-- Cuando se selecciona Otro %aje-->\n                  <ion-item *ngIf=\"doc.porcentajeProntoPago == -1\">\n                    <ion-label>Valor:</ion-label>\n                    <ion-select placeholder=\"Seleccione\" [(ngModel)]=\"doc.otroPorcentajeProntoPago\" (ionChange)=\"setTotalAPagar()\">\n                      <ion-select-option *ngFor=\"let p of otrosPorcentajesProntoPago\" [value]=\"p.value\">{{p.label}}</ion-select-option>\n                    </ion-select>\n                  </ion-item> \n                </div>\n              </div>\n            </div>\n          </ion-item>\n        </div>\n        \n      </div>\n    </ion-item-group>\n    <div *ngIf=\"item.docType=='Nota Credito'\" style=\"padding-bottom: 30px;\">\n      <ion-item *ngFor=\"let nc of item.notasCredito\">\n        <div class=\"nc\">\n          <span><b>Num:</b> {{nc.NumFolio}}</span><br>\n          <span><b>Fecha:</b> {{nc.FechaDocumento}}</span><br>\n          <span><b>Valor:</b> {{nc.TotalDocumento}}</span><br>\n          <span><b>Tipo:</b> {{nc.TipoNC}}</span><br>\n          <span><b>Comentario:</b> {{nc.Comentarios}}</span><br>\n        </div>\n      </ion-item>\n    </div>\n    \n  </ion-item-group>\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_ventas_cartera_cartera_module_ts.js.map