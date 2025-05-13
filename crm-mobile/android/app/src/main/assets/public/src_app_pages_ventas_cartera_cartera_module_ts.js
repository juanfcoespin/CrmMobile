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
            console.log('entro a map cartera por ns');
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
        document.verProntoPago = (rango && rango.range && (rango.range.includes('30') || rango.range.includes('31')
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

module.exports = ".nc {\n  font-size: 15px;\n  padding: 10px;\n  width: 100%;\n  background: #f5dddd;\n  color: #2e0101;\n}\n\n.totalSaldo {\n  color: red;\n  font-size: 26px;\n  text-align: right;\n  padding-right: 20px;\n}\n\n.descPP {\n  padding: 10px;\n  border: solid 1px #000;\n  border-radius: 10px;\n}\n\n.totalSaldo2 {\n  color: green;\n  font-size: 26px;\n  text-align: right;\n  padding-right: 20px;\n}\n\n.catalogDate {\n  font-size: 14px;\n  font-weight: lighter;\n  color: black;\n  text-align: right;\n  padding-right: 20px;\n}\n\n#contenedor {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n}\n\n.docType {\n  padding-left: 20px;\n  padding-top: 20px;\n  color: #052663;\n}\n\n.range {\n  font-size: 18px;\n  text-align: left;\n}\n\n.doc {\n  font-size: 14px;\n}\n\n.saldo {\n  font-size: 14px;\n  color: #d30f4a;\n  font-weight: bold;\n}\n\n.docEnfasis {\n  color: #052663;\n  font-weight: normal;\n}\n\n.docEnfasis2 {\n  font-size: 14px;\n  color: #771e83;\n  font-weight: normal;\n}\n\n.rangeDivider {\n  border-bottom: solid 1px #fff;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNhcnRlcmEucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZUFBQTtFQUNBLGFBQUE7RUFDQSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0FBQ0o7O0FBQ0E7RUFDSSxVQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUFFSjs7QUFBQTtFQUNJLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0FBR0o7O0FBREE7RUFDSSxZQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUFJSjs7QUFGQTtFQUNJLGVBQUE7RUFDQSxvQkFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FBS0o7O0FBSEE7RUFDSSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0FBTUo7O0FBSEE7RUFDSSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsY0FBQTtBQU1KOztBQUpBO0VBQ0ksZUFBQTtFQUNBLGdCQUFBO0FBT0o7O0FBTEE7RUFDSSxlQUFBO0FBUUo7O0FBTkE7RUFDSSxlQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0FBU0o7O0FBUEE7RUFDSSxjQUFBO0VBQ0EsbUJBQUE7QUFVSjs7QUFSQTtFQUNJLGVBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7QUFXSjs7QUFUQTtFQUNJLDZCQUFBO0FBWUoiLCJmaWxlIjoiY2FydGVyYS5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIubmN7XHJcbiAgICBmb250LXNpemU6IDE1cHg7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2IoMjQ1LCAyMjEsIDIyMSk7XHJcbiAgICBjb2xvcjogcmdiKDQ2LCAxLCAxKTtcclxufVxyXG4udG90YWxTYWxkb3tcclxuICAgIGNvbG9yOiByZWQ7XHJcbiAgICBmb250LXNpemU6IDI2cHg7XHJcbiAgICB0ZXh0LWFsaWduOiByaWdodDsgXHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAyMHB4O1xyXG59XHJcbi5kZXNjUFB7XHJcbiAgICBwYWRkaW5nOjEwcHg7IFxyXG4gICAgYm9yZGVyOiBzb2xpZCAxcHggIzAwMDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbn1cclxuLnRvdGFsU2FsZG8ye1xyXG4gICAgY29sb3I6IGdyZWVuO1xyXG4gICAgZm9udC1zaXplOiAyNnB4O1xyXG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7IFxyXG4gICAgcGFkZGluZy1yaWdodDogMjBweDtcclxufVxyXG4uY2F0YWxvZ0RhdGV7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogbGlnaHRlcjtcclxuICAgIGNvbG9yOiBibGFjaztcclxuICAgIHRleHQtYWxpZ246IHJpZ2h0OyBcclxuICAgIHBhZGRpbmctcmlnaHQ6IDIwcHg7XHJcbn1cclxuI2NvbnRlbmVkb3Ige1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7XHJcbiAgICBmbGV4LXdyYXA6IHdyYXA7XHJcbn1cclxuXHJcbi5kb2NUeXBle1xyXG4gICAgcGFkZGluZy1sZWZ0OiAyMHB4OyBcclxuICAgIHBhZGRpbmctdG9wOjIwcHg7XHJcbiAgICBjb2xvcjogcmdiKDUsIDM4LCA5OSk7XHJcbn1cclxuLnJhbmdle1xyXG4gICAgZm9udC1zaXplOiAxOHB4O1xyXG4gICAgdGV4dC1hbGlnbjogbGVmdDtcclxufVxyXG4uZG9je1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG59XHJcbi5zYWxkb3tcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGNvbG9yOiByZ2IoMjExLCAxNSwgNzQpO1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmRvY0VuZmFzaXN7XHJcbiAgICBjb2xvcjogcmdiKDUsIDM4LCA5OSk7XHJcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xyXG59XHJcbi5kb2NFbmZhc2lzMntcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGNvbG9yOiByZ2IoMTE5LCAzMCwgMTMxKTtcclxuICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XHJcbn1cclxuLnJhbmdlRGl2aWRlcntcclxuICAgIGJvcmRlci1ib3R0b206IHNvbGlkIDFweCAjZmZmO1xyXG59Il19 */";

/***/ }),

/***/ 7547:
/*!*******************************************************************!*\
  !*** ./src/app/pages/ventas/cartera/cartera.page.html?ngResource ***!
  \*******************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <div style=\"padding-top:20px\">\r\n    <app-client-info [client]=\"clientService.selectedClient\"></app-client-info>\r\n  </div>\r\n  <ion-label>\r\n    <h3 [class]=\"totalSaldoVencido>0 ? 'totalSaldo' : 'totalSaldo2'\">Cartera: USD {{transform(totalSaldoVencido.toFixed(2))}}</h3>\r\n    <p class=\"catalogDate\">Fecha Cartera: {{carteraDate}} </p>\r\n    <br>\r\n    <h3 class=\"totalSaldo2\">A pagar: USD {{transform(totalAPagar.toFixed(2))}}</h3>\r\n  </ion-label>\r\n  <ion-button *ngIf=\"totalAPagar>0\"\r\n    expand=\"block\"\r\n     (click)=\"registrarPago();\">Registrar Pago</ion-button>\r\n  <ion-item-group *ngFor=\"let item of cartera; let typeDocIndex = index\" [attr.data-index]=\"typeDocIndex\">\r\n    <ion-label>\r\n      <h1 class=\"docType\">\r\n        <span><u>{{(item.docType=='Nota Credito')?'Notas de Crédito':item.docType}}</u>:</span>\r\n        <span *ngIf=\"item.docType=='Factura' || item.docType=='Cheque Protestado'\"><br><h2>Seleccione el documento a pagar:</h2></span>\r\n      </h1>\r\n    </ion-label>\r\n    <ion-item-group *ngFor=\"let r of item.ranges; let rangeIndex = index\" [attr.data-index]=\"rangeIndex\">\r\n      <ion-item-divider *ngIf=\"item.docType=='Factura' || item.docType=='Cheque Protestado'\" class=\"rangeDivider\" (click)=\"showDocs(r)\">\r\n        <table width=\"100%\">\r\n          <tr>\r\n            <td width=\"100%\">\r\n              <ion-label>\r\n                <h2 class=\"range\">{{r.range}} (USD {{transform(r.totalRange.toFixed(2))}}  -  {{((r.totalRange/totalSaldoVencido)*100).toFixed(2)}} %)</h2>\r\n              </ion-label>\r\n            </td>\r\n            <td>\r\n              <ion-icon [name]=\"(!r.showDocs)?'chevron-down-outline':'chevron-up-outline'\"></ion-icon>\r\n            </td>\r\n          </tr>\r\n        </table>\r\n      </ion-item-divider>\r\n      <!-- para poder ocultar los documentos por rango -->\r\n      <div *ngIf=\"r.showDocs\">\r\n        <div *ngFor=\"let doc of r.docs ; let docIndex = index\" [attr.data-index]=\"docIndex\">\r\n          <div style=\"text-align: center;\">\r\n            <ion-button *ngIf=\"!doc.habilitado\" fill=\"outline\" (click)=\"habilitar(doc)\">Habilitar</ion-button>\r\n            <ion-item *ngIf=\"doc.verComentarioCobroPorExcepcion\" >\r\n              <ion-textarea placeholder=\"Comentario de cobro por excepción\" [(ngModel)] =\"doc.comentarioCobroPorExcepcion\"></ion-textarea>\r\n            </ion-item>\r\n          </div>\r\n          <ion-item disabled=\"{{!doc.habilitado}}\">\r\n            <div id=\"contenedor\" >\r\n              <table>\r\n                <tr>\r\n                  <td style=\"vertical-align: top;\">\r\n                    <ion-checkbox \r\n                      *ngIf=\"item.docType=='Factura' || item.docType=='Cheque Protestado'\"\r\n                      [(ngModel)] =\"doc.selected\" \r\n                      (click)=\"docChek(doc)\" \r\n                      (ionChange)=\"facturaChecked($event,item.ranges, rangeIndex, docIndex, typeDocIndex, r)\">\r\n                    </ion-checkbox>\r\n                  </td>\r\n                  <td>\r\n                    <app-pago-item [doc]=\"doc\"></app-pago-item>      \r\n                  </td>\r\n                </tr>\r\n              </table>\r\n              <!-- Descuento Pronto Pago -->\r\n              <div style=\" padding:10px;\">\r\n                <div *ngIf=\"doc.verProntoPago\" class=\"descPP\">\r\n                  <span><b>% Descuento Pronto Pago:</b></span>\r\n                  <ion-radio-group [(ngModel)] =\"doc.porcentajeProntoPago\" (ionChange)=\"setTotalAPagar(doc)\">\r\n                    <ion-list lines=\"none\" id=\"contenedor\">\r\n                      <ion-item *ngFor=\"let porcentaje of comunPorcentajesProntoPago\" style=\"--inner-padding-end: 0 !important;\"  >\r\n                        <ion-radio value=\"{{porcentaje.value}}\"></ion-radio>\r\n                        <ion-label>{{porcentaje.label}}</ion-label>\r\n                      </ion-item>\r\n                    </ion-list>\r\n                  </ion-radio-group>\r\n                  <!-- Cuando se selecciona Otro %aje-->\r\n                  <ion-item *ngIf=\"doc.porcentajeProntoPago == -1\">\r\n                    <ion-label>Valor:</ion-label>\r\n                    <ion-select placeholder=\"Seleccione\" [(ngModel)]=\"doc.otroPorcentajeProntoPago\" (ionChange)=\"setTotalAPagar()\">\r\n                      <ion-select-option *ngFor=\"let p of otrosPorcentajesProntoPago\" [value]=\"p.value\">{{p.label}}</ion-select-option>\r\n                    </ion-select>\r\n                  </ion-item> \r\n                </div>\r\n              </div>\r\n            </div>\r\n          </ion-item>\r\n        </div>\r\n        \r\n      </div>\r\n    </ion-item-group>\r\n    <div *ngIf=\"item.docType=='Nota Credito'\" style=\"padding-bottom: 30px;\">\r\n      <ion-item *ngFor=\"let nc of item.notasCredito\">\r\n        <div class=\"nc\">\r\n          <span><b>Num:</b> {{nc.NumFolio}}</span><br>\r\n          <span><b>Fecha:</b> {{nc.FechaDocumento}}</span><br>\r\n          <span><b>Valor:</b> {{nc.TotalDocumento}}</span><br>\r\n          <span><b>Tipo:</b> {{nc.TipoNC}}</span><br>\r\n          <span><b>Comentario:</b> {{nc.Comentarios}}</span><br>\r\n        </div>\r\n      </ion-item>\r\n    </div>\r\n    \r\n  </ion-item-group>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_ventas_cartera_cartera_module_ts.js.map