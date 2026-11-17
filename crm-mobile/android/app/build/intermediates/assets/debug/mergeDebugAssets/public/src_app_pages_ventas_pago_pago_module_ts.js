"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_ventas_pago_pago_module_ts"],{

/***/ 9298:
/*!**********************************************************!*\
  !*** ./src/app/pages/ventas/pago/pago-routing.module.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PagoPageRoutingModule": () => (/* binding */ PagoPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _pago_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pago.page */ 60772);




const routes = [
    {
        path: '',
        component: _pago_page__WEBPACK_IMPORTED_MODULE_0__.PagoPage
    },
    {
        path: 'print-recibo',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("src_app_pages_ventas_pago_print-recibo_print-recibo_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./print-recibo/print-recibo.module */ 80093)).then(m => m.PrintReciboPageModule)
    }
];
let PagoPageRoutingModule = class PagoPageRoutingModule {
};
PagoPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PagoPageRoutingModule);



/***/ }),

/***/ 96578:
/*!**************************************************!*\
  !*** ./src/app/pages/ventas/pago/pago.module.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PagoPageModule": () => (/* binding */ PagoPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _pago_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pago-routing.module */ 9298);
/* harmony import */ var _pago_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pago.page */ 60772);
/* harmony import */ var src_app_components_pago_item_pago_item_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/pago-item/pago-item.module */ 89991);
/* harmony import */ var src_app_components_date_date_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/date/date.component */ 37986);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);










let PagoPageModule = class PagoPageModule {
};
PagoPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule,
            _pago_routing_module__WEBPACK_IMPORTED_MODULE_0__.PagoPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.ReactiveFormsModule,
            src_app_components_pago_item_pago_item_module__WEBPACK_IMPORTED_MODULE_2__.PagoItemModule
        ],
        declarations: [_pago_page__WEBPACK_IMPORTED_MODULE_1__.PagoPage, src_app_components_date_date_component__WEBPACK_IMPORTED_MODULE_3__.DateComponent, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_4__.SearchComboComponent]
    })
], PagoPageModule);



/***/ }),

/***/ 60772:
/*!************************************************!*\
  !*** ./src/app/pages/ventas/pago/pago.page.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PagoPage": () => (/* binding */ PagoPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _pago_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pago.page.html?ngResource */ 54086);
/* harmony import */ var _pago_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pago.page.scss?ngResource */ 81518);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_msg_carteraMsg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/msg/carteraMsg */ 59096);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/pagoServices */ 67225);
/* harmony import */ var src_app_services_photo_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/photo.service */ 61957);
/* harmony import */ var src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/utils/numberUtils */ 35508);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/app/services/userServices */ 48048);


















let PagoPage = class PagoPage extends _basePage__WEBPACK_IMPORTED_MODULE_10__.BasePage {
    constructor(a, actionSheetController, pagoServices, alertController, headerService, userService, notificatioService, catalogService, photoService, route, cs) {
        super(a);
        this.a = a;
        this.actionSheetController = actionSheetController;
        this.pagoServices = pagoServices;
        this.alertController = alertController;
        this.headerService = headerService;
        this.userService = userService;
        this.notificatioService = notificatioService;
        this.catalogService = catalogService;
        this.photoService = photoService;
        this.route = route;
        this.cs = cs;
        this.pago = {};
        this.viewButtonCamara = false;
        this.bancos = [];
        this.isEditingTipoPago = false;
        this.currentTipoPago = {}; //TipoPagoMsg=new TipoPagoMsg();
        this.bancosJB = [];
        this.photoService.onPhotoTaked().subscribe(photoData => {
            this.pago.fotosComprobantes.push(photoData);
        });
        this.headerService.onPageChanged().subscribe(urlPage => {
            console.log(urlPage);
            if (urlPage == '/tabs/pago') {
                console.log('por init por header');
                this.inicializarPagina();
            }
        });
        this.notificatioService.onItemEdit().subscribe(me => {
            console.log(me);
            if (me && me.cacheName == 'pagos') {
                console.log('pago de cache');
                this.pago = me.cacheItem;
                console.log(this.pago);
            }
        });
        this.setCatalogos();
    }
    inicializarPagina() {
        console.log('inicializarPagina');
        this.pago = {};
        this.pago.facturasAPagar = src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.facturasAPagar;
        this.pago.totalPagado = 0;
        this.pago.tiposPago = [];
        this.pago.fotosComprobantes = [];
        this.pago.totalAPagar = src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.getTotalAPagar(this.pago.facturasAPagar);
        console.log(this.pago);
        this.setBancoTxt();
    }
    ngOnInit() { }
    cancelEditTipoPago() {
        this.isEditingTipoPago = false;
        src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.setTotalPagado(this.pago);
    }
    setCatalogos() {
        //bancos JB
        this.bancosJB.push({
            "code": "_SYS00000000689",
            "name": "Pichincha Cta Cte 3020975604"
        });
        this.bancosJB.push({
            "code": "_SYS00000000690",
            "name": "Produbanco Cta Cte 02005133846"
        });
        this.bancosJB.push({
            "code": "_SYS00000000691",
            "name": "Internacional Cta Cte 0500601729"
        });
        //bancos
        this.bancos = this.catalogService.getCatalogByName('banks');
        this.bancos.forEach(b => b.name = b.Nombre);
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'banks') {
                this.bancos = this.catalogService.getCatalogByName('banks');
            }
        });
    }
    tomarFoto() {
        this.photoService.takePhoto();
    }
    transform(value) {
        if (!value)
            return value;
        return src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.transform(value);
    }
    tieneTipoPagoYBanco() {
        for (let tp of this.pago.tiposPago) {
            if (tp.tipoPago == this.currentTipoPago.tipoPago && tp.bancoTxt == this.currentTipoPago.bancoTxt) {
                if (tp.tipoPago == 'Transferencia' && tp.NumTransferencia == this.currentTipoPago.NumTransferencia)
                    return true;
                if (tp.tipoPago == 'Cheque' && tp.NumCheque == this.currentTipoPago.NumCheque)
                    return true;
            }
        }
        return false;
    }
    tieneTipoPago(tipoPago) {
        for (let tp of this.pago.tiposPago) {
            if (tp.tipoPago == tipoPago)
                return true;
        }
        return false;
    }
    getTipoPago(tipoPago) {
        for (let tp of this.pago.tiposPago) {
            if (tp.tipoPago == tipoPago)
                return tp;
        }
        return null;
    }
    valid() {
        if (this.pago.totalPagado == 0) {
            this.show("Debe registrar el pago en al menos un tipo de pago", 'Advertencia');
            return false;
        }
        if (this.pago.tiposPago.length > 0 && this.pago.fotosComprobantes.length == 0) {
            if (this.tieneTipoPago('Transferencia') || this.tieneTipoPago('Cheque')) {
                this.show("Debe tomar una foto al comprobante de pago", 'Advertencia');
                return false;
            }
        }
        //que cubra algo de la última factura seleccionada
        const idexUltimaFactura = this.pago.facturasAPagar.length - 1;
        let saldoUltimaFactura = src_app_msg_carteraMsg__WEBPACK_IMPORTED_MODULE_2__.DocCarteraMsg.getToPayMasProntoPago(this.pago.facturasAPagar[idexUltimaFactura]);
        let pendienteDePago = this.pago.totalAPagar - this.pago.totalPagado;
        //Si no se ha hecho ningún abono a la última factura
        let diff = Math.abs(saldoUltimaFactura - pendienteDePago);
        if (diff < 1) { //el saldoUltimaFactura coincide con el pendienteDePago
            this.show("El monto registrado como pagado no cubre las facturas con deuda seleccionadas!!", 'Advertencia');
            return false;
        }
        return true;
    }
    tipoPagoValid() {
        console.log(this.currentTipoPago);
        console.log(this.pago);
        if (!this.currentTipoPago.tipoPago) {
            this.show("Debe registrar el tipo de pago!!");
            return false;
        }
        if (this.currentTipoPago.monto == 0) {
            this.show("Debe registrar el monto del pago!!");
            return false;
        }
        if ((src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.round(this.currentTipoPago.monto, 2) > src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.round(this.pago.totalAPagar, 2))
            || (src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.round(this.pago.totalPagado + this.currentTipoPago.monto, 2) > src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.round(this.pago.totalAPagar, 2))) {
            this.show("El monto del pago no puede ser superior al valor total de las facturas!!", 'Advertencia');
            return false;
        }
        if (!this.isEditingTipoPago) {
            const sumaPagos = this.pago.totalPagado + this.currentTipoPago.monto;
            if (src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.round(sumaPagos, 2) > src_app_utils_numberUtils__WEBPACK_IMPORTED_MODULE_8__.NumberUtils.round(this.pago.totalAPagar, 2)) {
                this.show("La suma de los pagos no puede ser superior al valor total de las facturas!!", 'Advertencia');
                return false;
            }
        }
        if (!this.isEditingTipoPago && this.currentTipoPago.tipoPago == "Efectivo" && this.tieneTipoPago("Efectivo")) {
            this.show("Ya está registrado el tipo pago: Efectivo!!");
            return false;
        }
        this.setBancoTxt();
        if (!this.isEditingTipoPago && this.currentTipoPago.tipoPago != "Efectivo" && this.tieneTipoPagoYBanco()) {
            this.show("Transaccion duplicada con el tipo pago:" + this.currentTipoPago.tipoPago + " y banco " + this.currentTipoPago.bancoTxt + "!!");
            return false;
        }
        switch (this.currentTipoPago.tipoPago) {
            case 'Transferencia':
                if (!this.currentTipoPago.fechaTransferencia) {
                    this.show("Debe registrar la fecha de la transferencia!!");
                    return false;
                }
                if (!this.validarFechaNoMayorActual(this.currentTipoPago.fechaTransferencia)) {
                    this.show("La Fecha de transferencia no puede ser mayor a la actual!!");
                    return false;
                }
                if (!this.currentTipoPago.CodigoCuentaJB) {
                    this.show("Debe registrar la cuenta de la transferencia!!");
                    return false;
                }
                if (!this.currentTipoPago.NumTransferencia) {
                    this.show("Debe registrar el número de transferencia!!");
                    return false;
                }
                break;
            case 'Cheque':
                if (!this.currentTipoPago.CodigoBanco) {
                    this.show("Debe registrar el banco al que pertenece el cheque!!");
                    return false;
                }
                if (!this.currentTipoPago.Posfechado) {
                    this.show("Debe indicar si el cheque es posfechado!!");
                    return false;
                }
                if (!this.currentTipoPago.NumCheque) {
                    this.show("Debe registrar el número de cheque!!");
                    return false;
                }
                if (!this.currentTipoPago.FechaVencimientoChequeStr) {
                    this.show("Debe registrar la fecha de vencimiento del cheque!!");
                    return false;
                }
                break;
        }
        return true;
    }
    validarFechaNoMayorActual(input, compararHora = false) {
        const fecha = this.toValidDate(input);
        if (!fecha)
            return false; // opción: lanzar error si prefieres
        const ahora = new Date();
        if (compararHora) {
            // comparar con precisión de milisegundos
            return fecha.getTime() <= ahora.getTime();
        }
        else {
            // comparar solo la parte de la fecha (día/mes/año)
            const fechaSinHora = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
            const hoySinHora = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
            return fechaSinHora.getTime() <= hoySinHora.getTime();
        }
    }
    toValidDate(input) {
        if (input == null)
            return null;
        if (input instanceof Date) {
            return isNaN(input.getTime()) ? null : input;
        }
        if (typeof input === 'number') {
            const d = new Date(input);
            return isNaN(d.getTime()) ? null : d;
        }
        if (typeof input === 'string') {
            // Si viene en formato "YYYY-MM-DD" es mejor parsearlo manualmente para evitar problemas de zona horaria
            const ymd = input.match(/^(\d{4})-(\d{2})-(\d{2})$/);
            if (ymd) {
                const year = Number(ymd[1]);
                const month = Number(ymd[2]) - 1; // months 0-11
                const day = Number(ymd[3]);
                const d = new Date(year, month, day);
                return isNaN(d.getTime()) ? null : d;
            }
            // Intentar parseo general (ISO, timestamps en string, etc.)
            const d = new Date(input);
            return isNaN(d.getTime()) ? null : d;
        }
        return null;
    }
    setBancoTxt() {
        this.setBancoTxt2(this.currentTipoPago);
        if (this.pago && this.pago.tiposPago) {
            this.pago.tiposPago.forEach(tp => {
                this.setBancoTxt2(tp);
            });
        }
    }
    onBancoSelected(e) {
        console.log(e);
        this.currentTipoPago.CodigoBanco = e.Cod;
        console.log(this.currentTipoPago);
    }
    setBancoTxt2(tp) {
        switch (tp.tipoPago) {
            case "Transferencia":
                this.bancosJB.forEach(b => {
                    if (b.code == tp.CodigoCuentaJB)
                        tp.bancoTxt = b.name;
                });
                break;
            case "Cheque":
                this.bancos.forEach(b => {
                    if (b.Cod == tp.CodigoBanco)
                        tp.bancoTxt = b.Nombre;
                });
                break;
        }
    }
    agregarTipoPago() {
        this.currentTipoPago = {};
        this.setMontoTipoPago();
        console.log(this.pago);
        this.isEditingTipoPago = true;
    }
    registrarTipoPago() {
        if (this.tipoPagoValid()) {
            //para que al limpiar currentTipoPago no se pierda la referencia del objeto
            //y se guarde una copia del objeto
            this.truncarNumTransferencia();
            let tipoPago = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__.ObjectUtils.getObjectCopy(this.currentTipoPago);
            console.log(tipoPago);
            if (tipoPago.key) { //edicion
                let index = this.pago.tiposPago.findIndex(tp => tp.key == tipoPago.key);
                this.pago.tiposPago[index] = tipoPago;
            }
            else { //insersión
                tipoPago.key = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_11__.StringUtils.getUnicKey();
                this.pago.tiposPago.push(tipoPago);
            }
            src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.setTotalPagado(this.pago);
            this.isEditingTipoPago = false;
        }
        else
            console.log('no valid');
    }
    editTipoPago(tp) {
        this.currentTipoPago = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__.ObjectUtils.getObjectCopy(tp);
        if (this.pago.totalPagado)
            this.pago.totalPagado -= this.currentTipoPago.monto;
        console.log(this.currentTipoPago);
        this.isEditingTipoPago = true;
    }
    deseaBorrar(tipoPago) {
        this.presentActionSheet(tipoPago);
    }
    deseaBorrarFoto(i) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, function* () {
            if (i < 0)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            console.log('delete foto');
                            this.pago.fotosComprobantes.splice(i, 1);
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
    presentActionSheet(tipoPago) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, function* () {
            if (!tipoPago)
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
                            this.deleteTipoPago(tipoPago);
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
    deleteTipoPago(tipoPago) {
        let id = this.pago.tiposPago.findIndex(tp => tp.key == tipoPago.key);
        this.pago.tiposPago.splice(id, 1);
        src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices.setTotalPagado(this.pago);
    }
    setMontoTipoPago() {
        this.currentTipoPago.monto = this.pago.totalAPagar - this.pago.totalPagado;
        if (this.currentTipoPago.monto < 1) // por los decimales
            this.currentTipoPago.monto = 0;
        if (this.currentTipoPago.monto > 0)
            this.currentTipoPago.monto = parseFloat(this.currentTipoPago.monto.toFixed(2));
        console.log(this.currentTipoPago);
    }
    registrarPago() {
        if (!this.valid())
            return;
        if (!this.pago.key) {
            this.pago.key = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_11__.StringUtils.getUnicKey();
            this.pago.CodCliente = this.cs.selectedClient.id;
            this.pago.client = this.cs.selectedClient.name;
            console.log(this.cs.selectedClient);
            this.pago.rucClient = this.cs.selectedClient.ruc;
        }
        this.pago.tiposPagoToSave = this.getTiposPagoToSave();
        this.pago.Vendedor = this.userService.currentUser.Nombre;
        console.log(this.pago);
        this.setNumRecibo();
        this.notificatioService.saveItemOnCache(this.pago, 'pagos');
        this.confirmarImprimir();
    }
    truncarNumTransferencia() {
        // en sap el NumTransferencia máximo es de 10 caracteres... se trunca a esta longitud
        console.log(this.currentTipoPago.NumTransferencia);
        if (this.currentTipoPago.NumTransferencia && this.currentTipoPago.NumTransferencia > 0 && this.currentTipoPago.NumTransferencia.toString().length > 10)
            this.currentTipoPago.NumTransferencia = this.currentTipoPago.NumTransferencia.toString().substring(0, 10);
        console.log(this.currentTipoPago);
    }
    setNumRecibo() {
        this.pago.fechaImpresion = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_11__.StringUtils.getCurrentDate(false, true);
        console.log(this.pago.fechaImpresion);
        //2024-06-14 11:48:06 a.m.
        var numRecibo = this.pago.fechaImpresion;
        // se reemplaza ':' '-' '.' y ' '
        numRecibo = numRecibo.replace(/[-.: ]/g, "");
        console.log(numRecibo);
        if (numRecibo.length >= 14) {
            numRecibo = numRecibo.substring(2, 14);
        }
        if (this.userService.currentUser && this.userService.currentUser.IdVendor)
            numRecibo = 'RCJB' + this.userService.currentUser.IdVendor + numRecibo;
        this.pago.numRecibo = numRecibo;
        console.log(this.pago.numRecibo);
    }
    confirmarImprimir() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Pago Guardado Correctamente!!',
                subHeader: 'Recuerde sincronizarlo para que se envíe a planta central. Desea Imprimir el recibo?',
                buttons: [
                    {
                        text: 'No',
                        handler: () => { this.route.navigateByUrl('tabs/client'); },
                    },
                    {
                        text: 'Si',
                        handler: () => {
                            this.imprimirRecibo();
                        },
                    },
                ],
            });
            yield alert.present();
        });
    }
    getTiposPagoToSave() {
        let ms = [];
        let cheques = this.pago.tiposPago.filter(tp => tp.tipoPago == 'Cheque' && tp.Posfechado == 'N');
        let chequesPosfechados = this.pago.tiposPago.filter(tp => tp.tipoPago == 'Cheque' && tp.Posfechado == 'S');
        //registro de pagos en efectivo y transferencias
        this.pago.tiposPago.forEach(tp => {
            if (tp.tipoPago != 'Cheque') {
                ms.push(tp);
            }
        });
        //add cheques
        if (cheques.length > 0) {
            ms.push({
                tipoPago: 'Cheque',
                cheques: this.getCheques(cheques)
            });
        }
        //add cheques posfechados
        if (chequesPosfechados.length > 0) {
            ms.push({
                tipoPago: 'ChequePosfechado',
                cheques: this.getCheques(chequesPosfechados)
            });
        }
        console.log(ms);
        return ms;
    }
    getCheques(me) {
        let ms = [];
        me.forEach(tp => {
            ms.push({
                bancoTxt: tp.bancoTxt,
                NumCheque: tp.NumCheque,
                monto: tp.monto,
                CodigoBanco: tp.CodigoBanco,
                FechaVencimientoChequeStr: tp.FechaVencimientoChequeStr,
                Posfechado: tp.Posfechado
            });
        });
        return ms;
    }
    imprimirRecibo() {
        this.route.navigateByUrl('tabs/printPago').then(() => {
            console.log(this.pago);
            this.pagoServices.printRecibo(this.pago);
        });
    }
};
PagoPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.ActionSheetController },
    { type: src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.AlertController },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_12__.HeaderServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_13__.UserServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_5__.NotificationServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_photo_service__WEBPACK_IMPORTED_MODULE_7__.PhotoService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_16__.Router },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__.ClientServices }
];
PagoPage = (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_17__.Component)({
        selector: 'app-pago',
        template: _pago_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_pago_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PagoPage);



/***/ }),

/***/ 61957:
/*!*******************************************!*\
  !*** ./src/app/services/photo.service.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PhotoService": () => (/* binding */ PhotoService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _capacitor_camera__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/camera */ 4241);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);



//import { Filesystem, Directory } from '@capacitor/filesystem';
//import { Preferences } from '@capacitor/preferences';

let PhotoService = class PhotoService {
    constructor() {
        this._photoTaked = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    getPhoto(data) {
        return 'data:image/png;base64,' + data;
    }
    takePhoto() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            const image = yield _capacitor_camera__WEBPACK_IMPORTED_MODULE_0__.Camera.getPhoto({
                quality: 90,
                allowEditing: true,
                resultType: _capacitor_camera__WEBPACK_IMPORTED_MODULE_0__.CameraResultType.Base64
            });
            var data = image.base64String;
            if (data) {
                this._photoTaked.next(data);
            }
        });
    }
    ;
    onPhotoTaked() {
        return this._photoTaked.asObservable();
    }
};
PhotoService.ctorParameters = () => [];
PhotoService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
        providedIn: 'root'
    })
], PhotoService);



/***/ }),

/***/ 34830:
/*!****************************************************************!*\
  !*** ./node_modules/@capacitor/camera/dist/esm/definitions.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CameraSource": () => (/* binding */ CameraSource),
/* harmony export */   "CameraDirection": () => (/* binding */ CameraDirection),
/* harmony export */   "CameraResultType": () => (/* binding */ CameraResultType)
/* harmony export */ });
var CameraSource;
(function (CameraSource) {
    /**
     * Prompts the user to select either the photo album or take a photo.
     */
    CameraSource["Prompt"] = "PROMPT";
    /**
     * Take a new photo using the camera.
     */
    CameraSource["Camera"] = "CAMERA";
    /**
     * Pick an existing photo fron the gallery or photo album.
     */
    CameraSource["Photos"] = "PHOTOS";
})(CameraSource || (CameraSource = {}));
var CameraDirection;
(function (CameraDirection) {
    CameraDirection["Rear"] = "REAR";
    CameraDirection["Front"] = "FRONT";
})(CameraDirection || (CameraDirection = {}));
var CameraResultType;
(function (CameraResultType) {
    CameraResultType["Uri"] = "uri";
    CameraResultType["Base64"] = "base64";
    CameraResultType["DataUrl"] = "dataUrl";
})(CameraResultType || (CameraResultType = {}));


/***/ }),

/***/ 4241:
/*!**********************************************************!*\
  !*** ./node_modules/@capacitor/camera/dist/esm/index.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CameraDirection": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraDirection),
/* harmony export */   "CameraResultType": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraResultType),
/* harmony export */   "CameraSource": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraSource),
/* harmony export */   "Camera": () => (/* binding */ Camera)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 26549);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 34830);

const Camera = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('Camera', {
    web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_camera_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 71327)).then(m => new m.CameraWeb()),
});




/***/ }),

/***/ 81518:
/*!*************************************************************!*\
  !*** ./src/app/pages/ventas/pago/pago.page.scss?ngResource ***!
  \*************************************************************/
/***/ ((module) => {

module.exports = "ion-item-divider {\n  --background: #0c1548;\n  color: white;\n  /* Texto blanco */\n}\n\n.tipoPago {\n  font-size: 12px;\n  padding-top: 5px;\n  padding-bottom: 5px;\n}\n\n.totalSaldo2 {\n  color: green;\n  font-size: 26px;\n  text-align: right;\n  padding-right: 20px;\n}\n\n.docEnfasis {\n  color: #052663;\n  font-weight: normal;\n}\n\n.doc {\n  font-size: 14px;\n}\n\nion-select {\n  max-width: 100% !important;\n}\n\nion-fab-button {\n  width: 40px;\n  height: 40px;\n}\n\nth, td {\n  padding-left: 10px;\n  padding-right: 10px;\n}\n\n#contenedor {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBhZ28ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0kscUJBQUE7RUFDQSxZQUFBO0VBQWMsaUJBQUE7QUFFbEI7O0FBQ0E7RUFDSSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxtQkFBQTtBQUVKOztBQUNBO0VBQ0ksWUFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FBRUo7O0FBQUE7RUFDSSxjQUFBO0VBQ0EsbUJBQUE7QUFHSjs7QUFEQTtFQUNJLGVBQUE7QUFJSjs7QUFGQTtFQUNJLDBCQUFBO0FBS0o7O0FBSEE7RUFDSSxXQUFBO0VBQ0EsWUFBQTtBQU1KOztBQUpBO0VBQ0ksa0JBQUE7RUFDQSxtQkFBQTtBQU9KOztBQUxBO0VBQ0ksYUFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtBQVFKIiwiZmlsZSI6InBhZ28ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWl0ZW0tZGl2aWRlciB7XG4gICAgLS1iYWNrZ3JvdW5kOiAjMGMxNTQ4O1xuICAgIGNvbG9yOiB3aGl0ZTsgLyogVGV4dG8gYmxhbmNvICovXG59XG5cbi50aXBvUGFnb3tcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgcGFkZGluZy10b3A6IDVweDtcbiAgICBwYWRkaW5nLWJvdHRvbTogNXB4O1xufVxuXG4udG90YWxTYWxkbzJ7XG4gICAgY29sb3I6IGdyZWVuO1xuICAgIGZvbnQtc2l6ZTogMjZweDtcbiAgICB0ZXh0LWFsaWduOiByaWdodDsgXG4gICAgcGFkZGluZy1yaWdodDogMjBweDtcbn1cbi5kb2NFbmZhc2lze1xuICAgIGNvbG9yOiByZ2IoNSwgMzgsIDk5KTtcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xufVxuLmRvY3tcbiAgICBmb250LXNpemU6IDE0cHg7XG59XG5pb24tc2VsZWN0e1xuICAgIG1heC13aWR0aDogMTAwJSAhaW1wb3J0YW50O1xufVxuaW9uLWZhYi1idXR0b257XG4gICAgd2lkdGg6IDQwcHg7XG4gICAgaGVpZ2h0OiA0MHB4O1xufVxudGgsIHRke1xuICAgIHBhZGRpbmctbGVmdDogMTBweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMHB4O1xufVxuI2NvbnRlbmVkb3Ige1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgICBmbGV4LXdyYXA6IHdyYXA7XG59Il19 */";

/***/ }),

/***/ 54086:
/*!*************************************************************!*\
  !*** ./src/app/pages/ventas/pago/pago.page.html?ngResource ***!
  \*************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <div *ngIf=\"!isEditingTipoPago\">\n    <div *ngIf=\"pago && pago.client\">\n      <p><b>Cliente:</b> {{pago.client}}</p>\n    </div>\n    <h3 class=\"totalSaldo2\">A pagar: USD {{transform(pago.totalAPagar)}} </h3>\n    <ion-item-divider>\n      Facturas a Pagar\n    </ion-item-divider>\n    <ion-item *ngFor=\"let doc of pago.facturasAPagar\">\n      <app-pago-item [doc]=\"doc\"></app-pago-item>\n    </ion-item>\n    <ion-item>\n      <ion-label class=\"totalSaldo2\">Pagado: {{pago.totalPagado}}</ion-label>\n    </ion-item>\n    <ion-item-divider>\n      Registro de pagos\n    </ion-item-divider>\n    <div style=\"text-align: center;\">\n      <ion-button fill=\"outline\" (click)=\"agregarTipoPago();\">Agregar</ion-button>\n    </div>\n    <!-- Detalle Pagos -->\n    <ion-item-sliding #slidingItem *ngFor=\"let tp of pago.tiposPago\">\n      <ion-item>\n        <div class=\"tipoPago\">\n          <span><b>Tipo:</b> {{tp.tipoPago}}</span><br>\n          <span><b>Monto:</b> {{tp.monto}} USD</span><br>\n          <span *ngIf=\"tp.bancoTxt\"><b>Banco:</b> {{tp.bancoTxt}}<br></span>\n          <span *ngIf=\"tp.NumTransferencia\"><b>Num Transf:</b> {{tp.NumTransferencia}}<br></span>\n          <span *ngIf=\"tp.NumCheque\"><b>Num Cheque:</b> {{tp.NumCheque}}<br></span>\n          <span *ngIf=\"tp.Posfechado\"><b>Post Fechado:</b> {{tp.Posfechado}}<br></span>\n          <span *ngIf=\"tp.FechaVencimientoChequeStr\"><b>F. Venc:</b> {{tp.FechaVencimientoChequeStr.substring(0,10)}}</span>\n        </div>\n      </ion-item>\n      <ion-item-options>\n        <ion-item-option (click)=\"editTipoPago(tp)\">\n          Editar\n        </ion-item-option>\n        <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrar(tp)\">\n          Borrar\n        </ion-item-option>\n      </ion-item-options>\n    </ion-item-sliding>\n    <!-- fotos respaldo -->\n    <ion-item-sliding #slidingItem *ngFor=\"let img of pago.fotosComprobantes; let i=index\">\n      <ion-item>\n        <ion-img [src]=\"photoService.getPhoto(img)\"></ion-img>\n      </ion-item>\n      <ion-item-options>\n        <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrarFoto(i)\">\n          Borrar\n        </ion-item-option>\n      </ion-item-options>\n    </ion-item-sliding>\n    \n    <ion-item-divider>\n      <ion-label>Comentarios del pago</ion-label>\n    </ion-item-divider>\n    <ion-item>\n      <ion-textarea [(ngModel)]=\"pago.comment\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\n    </ion-item>\n    <ion-button expand=\"block\" fill=\"clear\" (click)=\"tomarFoto();\">\n      <ion-icon name=\"camera\"></ion-icon>\n      Tomar Foto Comprobantes Pago\n    </ion-button>\n    <ion-button expand=\"block\" (click)=\"registrarPago();\">Guardar Pago e imprimir</ion-button>\n  </div>\n\n  <!-- agregar / editar tipo pago-->\n  <div *ngIf=\"isEditingTipoPago\">\n    <ion-item>\n      <ion-label position=\"stacked\">Tipo Pago:</ion-label>\n      <ion-select [(ngModel)]=\"currentTipoPago.tipoPago\" okText=\"Aceptar\" cancelText=\"Cancelar\">\n        <ion-select-option value=\"Transferencia\">Transferencia</ion-select-option>\n        <ion-select-option value=\"Efectivo\">Efectivo</ion-select-option>\n        <ion-select-option value=\"Cheque\">Cheque</ion-select-option>\n      </ion-select>\n    </ion-item>\n    <app-date *ngIf=\"currentTipoPago.tipoPago=='Transferencia'\" label=\"Fecha Transferencia\" [(dateValue)]=\"currentTipoPago.fechaTransferencia\"></app-date>\n    <ion-item>\n      <ion-label position=\"stacked\">Monto Pago:</ion-label>\n      <ion-input type=\"number\" min=\"0\" [(ngModel)]=\"currentTipoPago.monto\"></ion-input>\n    </ion-item>\n    <div *ngIf=\"currentTipoPago.tipoPago=='Transferencia'\">\n      <ion-item >\n        <ion-label position=\"stacked\">CuentaBanco JB:</ion-label>\n        <ion-select [(ngModel)]=\"currentTipoPago.CodigoCuentaJB\" okText=\"Aceptar\" cancelText=\"Cancelar\">\n          <ion-select-option *ngFor=\"let b of bancosJB\" value=\"{{b.code}}\">{{b.name}}</ion-select-option>\n        </ion-select>\n      </ion-item>\n    </div>\n    <ion-item *ngIf=\"currentTipoPago.tipoPago=='Transferencia'\">\n      <ion-label position=\"stacked\">Num Transferencia:</ion-label>\n      <ion-input [(ngModel)]=\"currentTipoPago.NumTransferencia\"></ion-input>\n    </ion-item>\n    \n    <app-search-combo *ngIf=\"currentTipoPago.tipoPago=='Cheque'\" [data]=\"bancos\"\n        (selectedItemChange)=\"onBancoSelected($event)\"\n          label=\"Banco Cheque\"></app-search-combo>\n    <ion-item *ngIf=\"currentTipoPago.tipoPago=='Cheque'\">\n      <ion-label>Posfechado?:</ion-label>\n      <ion-select [(ngModel)]=\"currentTipoPago.Posfechado\" okText=\"Aceptar\" cancelText=\"Cancelar\">\n        <ion-select-option value=\"S\">SI</ion-select-option>\n        <ion-select-option value=\"N\">NO</ion-select-option>\n      </ion-select>\n    </ion-item>\n    <ion-item *ngIf=\"currentTipoPago.tipoPago=='Cheque'\">\n      <ion-label>Num Cheque:</ion-label>\n      <ion-input type=\"number\" min=\"0\" [(ngModel)]=\"currentTipoPago.NumCheque\"></ion-input>\n    </ion-item>\n    <app-date *ngIf=\"currentTipoPago.tipoPago=='Cheque'\"\n     label=\"Fec. Vencimiento:\" \n     [(dateValue)]=\"currentTipoPago.FechaVencimientoChequeStr\"></app-date>\n    <ion-list style=\"text-align: center;\">\n      <ion-button fill=\"outline\" (click)=\"registrarTipoPago();\">Aceptar</ion-button>\n      <ion-button fill=\"outline\" (click)=\"cancelEditTipoPago();\">Cancelar</ion-button>\n    </ion-list>\n  </div>\n</ion-content>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_ventas_pago_pago_module_ts.js.map