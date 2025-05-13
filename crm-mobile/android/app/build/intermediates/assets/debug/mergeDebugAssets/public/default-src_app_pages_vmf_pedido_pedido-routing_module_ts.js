"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_pages_vmf_pedido_pedido-routing_module_ts"],{

/***/ 25869:
/*!***********************************************************!*\
  !*** ./src/app/pages/vmf/pedido/pedido-routing.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PedidoPageRoutingModule": () => (/* binding */ PedidoPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _pedido_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pedido.page */ 28013);




const routes = [
    {
        path: '',
        component: _pedido_page__WEBPACK_IMPORTED_MODULE_0__.PedidoPage
    },
    {
        path: 'registro-factura',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_vmf_pedido_registro-factura_registro-factura_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./registro-factura/registro-factura.module */ 18596)).then(m => m.RegistroFacturaPageModule)
    }
];
let PedidoPageRoutingModule = class PedidoPageRoutingModule {
};
PedidoPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PedidoPageRoutingModule);



/***/ }),

/***/ 28013:
/*!*************************************************!*\
  !*** ./src/app/pages/vmf/pedido/pedido.page.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PedidoPage": () => (/* binding */ PedidoPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _pedido_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pedido.page.html?ngResource */ 28264);
/* harmony import */ var _pedido_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pedido.page.scss?ngResource */ 39271);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/pedidoServices */ 30265);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);













let PedidoPage = class PedidoPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, catalogService, actionSheetController, route, notificationService, headerService) {
        super(ac);
        this.catalogService = catalogService;
        this.actionSheetController = actionSheetController;
        this.route = route;
        this.notificationService = notificationService;
        this.headerService = headerService;
        this.current = {};
        this.distribuidores = [];
        this.farmacias = [];
        this.currentLinea = {};
        this.currentFactura = {};
        this.articulos = [];
        this.setCatalogos();
        this.headerService.onPageChanged().subscribe(page => {
            if (page = '/tabs/pedido') {
                if (src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.cachePedido && src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.cachePedido.lineas) {
                    this.current = src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.cachePedido;
                    console.log(this.current);
                    src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.cachePedido = {};
                    console.log(this.current);
                }
                if (src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.nuevoPedido) {
                    src_app_services_pedidoServices__WEBPACK_IMPORTED_MODULE_8__.PedidoServices.nuevoPedido = false;
                    this.encerarPantalla();
                }
            }
        });
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'articulosVenta' || catalogName == 'distribuidores')
                this.setCatalogos();
        });
    }
    ngOnInit() {
    }
    setCatalogos() {
        this.distribuidores = this.catalogService.getCatalogByName('distribuidores');
        this.farmacias = this.getFarmaciasPedido();
        this.articulos = this.catalogService.getCatalogByName('articulosVenta');
    }
    getFarmaciasPedido() {
        var ms = [];
        let farmacias = this.catalogService.getCatalogByName('farmacias');
        farmacias.forEach(farmacia => {
            var item = { id: farmacia.id, name: farmacia.farmacia };
            if (farmacia.ruc)
                item.name += " (" + farmacia.ruc + ")";
            ms.push(item);
        });
        return ms;
    }
    agregar() {
        this.editando = true;
        this.headerService.setViewBackButtonChange(false);
    }
    setSubtotal() {
        this.currentLinea.subtotal = this.currentLinea.cantidad * this.currentLinea.articulo.precio;
        ;
        this.currentLinea.descuento = 0;
        this.currentLinea.total = 0;
        if (this.currentLinea.porcentajeDescuento)
            this.currentLinea.descuento = this.currentLinea.subtotal * this.currentLinea.porcentajeDescuento / 100;
        if (this.currentLinea.descuento) {
            this.currentLinea.total = this.currentLinea.subtotal - this.currentLinea.descuento;
        }
    }
    setTotalPedido() {
        this.current.total = 0;
        this.current.subtotal = 0;
        this.current.descuento = 0;
        this.current.lineas.forEach(linea => {
            this.current.subtotal += linea.subtotal;
            this.current.descuento += linea.descuento;
        });
        this.current.total = this.current.subtotal - this.current.descuento;
    }
    guardarArticulo() {
        if (this.articuloValido()) {
            let linea = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_4__.ObjectUtils.getObjectCopy(this.currentLinea);
            if (!this.current.lineas)
                this.current.lineas = [];
            if (!linea.id && !this.existeArticulo()) { //nuevo
                linea.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__.StringUtils.getUnicKey();
                this.current.lineas.push(linea);
            }
            else { //actualizar
                var index = this.current.lineas.findIndex(l => l.id == linea.id);
                this.current.lineas[index] = linea;
            }
            this.cancelar();
            this.setTotalPedido();
        }
    }
    articuloValido() {
        if (!this.currentLinea.articulo) {
            this.show("Debe registrar un artículo!!");
            return false;
        }
        if (!this.currentLinea.cantidad) {
            this.show("Debe registrar una cantidad!!");
            return false;
        }
        if (this.currentLinea.bonificacion && (this.currentLinea.bonificacion > this.currentLinea.cantidad)) {
            this.show("La bonificación no puede ser mayor que la cantidad!!");
            return false;
        }
        return true;
    }
    existeArticulo() {
        if (!this.current.lineas)
            return false;
        for (let linea of this.current.lineas) {
            if (linea.articulo.name == this.currentLinea.articulo.name) {
                this.show("Este artículo ya se encuentra registrado, si desea puede actualizar la cantidad!!");
                return true;
            }
        }
        return false;
    }
    cancelar() {
        this.editando = false;
        this.currentLinea = {};
        this.headerService.setViewBackButtonChange(true);
    }
    edit(linea) {
        this.currentLinea = linea;
        this.editando = true;
    }
    deseaBorrar(linea) {
        this.opcionesBorrar(linea);
    }
    opcionesBorrar(linea) {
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
                            this.borrar(linea);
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
    borrar(linea) {
        const index = this.current.lineas.findIndex(l => l.id == linea.id);
        this.current.lineas.splice(index, 1);
        this.setTotalPedido();
    }
    guardarFactura() {
        if (this.facturaValida()) {
            let factura = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_4__.ObjectUtils.getObjectCopy(this.currentFactura);
            if (!this.current.facturas)
                this.current.facturas = [];
            if (!factura.id) { //nuevo
                factura.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__.StringUtils.getUnicKey();
                this.current.facturas.push(factura);
            }
            else { //actualizar
                var index = this.current.facturas.findIndex(f => f.id == factura.id);
                this.current.facturas[index] = factura;
            }
            console.log(this.current);
            this.cancelarFactura();
        }
    }
    facturaValida() {
        if (!this.currentFactura.fecha) {
            this.show("Debe registrar la fecha!!");
            return false;
        }
        if (this.currentFactura.fecha < this.current.fechaPedido) {
            this.show("La fecha de la factura no puede ser menor que la del pedido!!");
            return false;
        }
        if (!this.currentFactura.numFactura && !this.currentFactura.numPedido) {
            this.show("Debe registrar el número de Factura ó pedido!!");
            return false;
        }
        if (!this.currentFactura.valor) {
            this.show("Debe el valor de la factura!!");
            return false;
        }
        return true;
    }
    cancelarFactura() {
        this.editandoFactura = false;
        this.currentFactura = {};
        this.headerService.setViewBackButtonChange(true);
    }
    editFactura(factura) {
        this.currentFactura = factura;
        this.editandoFactura = true;
    }
    deseaBorrarFactura(factura) {
        this.opcionesBorrarFactura(factura);
    }
    opcionesBorrarFactura(factura) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            if (!factura)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            this.borrarFactura(factura);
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
    borrarFactura(factura) {
        const index = this.current.facturas.findIndex(f => f.id == factura.id);
        this.current.facturas.splice(index, 1);
    }
    agregarFactura() {
        this.editandoFactura = true;
        this.headerService.setViewBackButtonChange(false);
    }
    //En caché
    guardar() {
        console.log(this.current);
        const visitador = this.catalogService.getCatalogByName('infoVisitador');
        console.log(visitador);
        this.current.idRepresentante = visitador.id;
        if (this.valid()) {
            if (!this.current.key)
                this.current.key = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__.StringUtils.getUnicKey();
            console.log(this.current);
            this.notificationService.saveItemOnCache(this.current, 'pedidos');
            this.show("Se ha Guardado el pedido exitosamente. Recuerde Sincronizarla para que se registre en planta central!!");
            this.encerarPantalla();
            this.route.navigateByUrl('tabs/home');
        }
    }
    encerarPantalla() {
        this.current = {};
        this.currentLinea = {};
        this.currentFactura = {};
    }
    valid() {
        if (!this.current.idRepresentante) {
            this.show("No se ha registrado en representante responsable de este pedido, sincronice el catálogo (Información del Visitador) y vuelva a intentar");
            return false;
        }
        if (!this.current.distribuidor) {
            this.show("Debe registrar el distribuidor!!");
            return false;
        }
        if (!this.current.farmacia) {
            this.show("Debe registrar la farmacia!!");
            return false;
        }
        if (!this.current.fechaPedido) {
            this.show("Debe registrar la fecha del pedido!!");
            return false;
        }
        if (!this.current.lineas || this.current.lineas.lenght == 0) {
            this.show("Debe registrar los productos del pedido!!");
            return false;
        }
        return true;
    }
};
PedidoPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_2__.CatalogServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ActionSheetController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_6__.NotificationServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_7__.HeaderServices }
];
PedidoPage = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
        selector: 'app-pedido',
        template: _pedido_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_pedido_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], PedidoPage);



/***/ }),

/***/ 39271:
/*!**************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/pedido.page.scss?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = "@charset \"UTF-8\";\n.boton {\n  --background: #0c1548;\n  /* Cambia el color de fondo del botón */\n  --ion-color-base: #ffffff;\n  /* Cambia el color del texto del botón */\n  --border-radius: 12px;\n}\n.orderItem {\n  font-size: 12px;\n  text-align: center;\n  padding-left: 10px;\n  padding-right: 10px;\n  font-weight: lighter;\n}\n.orderItemHeader {\n  font-size: 12px;\n  text-align: center;\n  font-weight: bold;\n}\n.productName {\n  font-size: 10px;\n}\nion-item-divider {\n  --background: #0c1548;\n  /* Fondo verde */\n  color: white;\n  /* Texto blanco */\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBlZGlkby5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCO0VBQ0kscUJBQUE7RUFBdUIsdUNBQUE7RUFDdkIseUJBQUE7RUFBMkIsd0NBQUE7RUFDM0IscUJBQUE7QUFJSjtBQUZBO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLG9CQUFBO0FBS0o7QUFIQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FBTUo7QUFKQTtFQUNJLGVBQUE7QUFPSjtBQUxBO0VBQ0kscUJBQUE7RUFBdUIsZ0JBQUE7RUFDdkIsWUFBQTtFQUFjLGlCQUFBO0FBVWxCIiwiZmlsZSI6InBlZGlkby5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuYm90b257XHJcbiAgICAtLWJhY2tncm91bmQ6ICMwYzE1NDg7IC8qIENhbWJpYSBlbCBjb2xvciBkZSBmb25kbyBkZWwgYm90w7NuICovXHJcbiAgICAtLWlvbi1jb2xvci1iYXNlOiAjZmZmZmZmOyAvKiBDYW1iaWEgZWwgY29sb3IgZGVsIHRleHRvIGRlbCBib3TDs24gKi9cclxuICAgIC0tYm9yZGVyLXJhZGl1czogMTJweDtcclxufVxyXG4ub3JkZXJJdGVte1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxMHB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogMTBweDtcclxuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xyXG59XHJcbi5vcmRlckl0ZW1IZWFkZXJ7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBmb250LXdlaWdodDogYm9sZDtcclxufVxyXG4ucHJvZHVjdE5hbWV7XHJcbiAgICBmb250LXNpemU6IDEwcHg7XHJcbn1cclxuaW9uLWl0ZW0tZGl2aWRlciB7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMwYzE1NDg7IC8qIEZvbmRvIHZlcmRlICovXHJcbiAgICBjb2xvcjogd2hpdGU7IC8qIFRleHRvIGJsYW5jbyAqL1xyXG59XHJcbiJdfQ== */";

/***/ }),

/***/ 28264:
/*!**************************************************************!*\
  !*** ./src/app/pages/vmf/pedido/pedido.page.html?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <div *ngIf=\"!editando && !editandoFactura\">\r\n    <app-search-combo [data]=\"distribuidores\"\r\n    [(selectedItem)]=\"current.distribuidor\"\r\n    label=\"Distribuidor\"></app-search-combo>\r\n  <app-search-combo [data]=\"farmacias\"\r\n    [(selectedItem)]=\"current.farmacia\"\r\n    label=\"Farmacia\"></app-search-combo>\r\n  <app-date label=\"Fecha Pedido\" [(dateValue)]=\"current.fechaPedido\"></app-date>\r\n  <ion-item>\r\n    <ion-label>Correo Adicional:</ion-label>\r\n    <ion-input [(ngModel)]=\"current.correoAdicional\"></ion-input>\r\n  </ion-item>\r\n  <ion-item-group >\r\n    <ion-item-divider>\r\n      <ion-label>\r\n        Detalle Productos\r\n      </ion-label>\r\n    </ion-item-divider>\r\n    <!-- Lineas del pedido -->\r\n    <div>\r\n      <div>\r\n        <ion-item-sliding #slidingItem *ngFor=\"let l of current.lineas\">\r\n          <ion-item>\r\n            <div style=\"width: 100%;\">\r\n              <table width=\"100%\">\r\n                <tr>\r\n                  <td class=\"productName\">{{l.articulo.name}}</td>\r\n                  <td valign=\"top\" width=\"30%\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Cantidad:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{l.cantidad}} <span *ngIf=\"l.bonificacion\">+ {{l.bonificacion}}</span>\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">PVF:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{l.articulo.precio}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Subtotal:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{l.subtotal.toFixed(2)}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                </tr>\r\n                <tr>\r\n                  <td valign=\"top\" colspan=\"3\" align=\"right\" *ngIf=\"l.descuento\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Descuento:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{l.descuento.toFixed(2)}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                  <td valign=\"top\" *ngIf=\"l.total\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Total:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{l.total.toFixed(2)}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                </tr>\r\n              </table>\r\n            </div>\r\n          </ion-item>\r\n          <ion-item-options *ngIf=\"!viewingOrder && !current.idBdd\">\r\n            <ion-item-option (click)=\"edit(l)\">\r\n              Editar\r\n            </ion-item-option>\r\n            <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrar(l)\">\r\n              Borrar\r\n            </ion-item-option>\r\n          </ion-item-options>\r\n        </ion-item-sliding>\r\n      </div>\r\n      <table width=\"100%\">\r\n        <tr>\r\n          <td align=\"right\" *ngIf=\"current.lineas && current.lineas.length>0\" style=\"padding-right:10px; padding-bottom:10px; font-size: 12px;\">\r\n            <table>\r\n              <tr>\r\n                <td align=\"right\" style=\"padding-top: 15px;\">Subtotal: {{current.subtotal.toFixed(2)}} USD</td>\r\n              </tr>\r\n              <tr *ngIf=\"current.descuento\">\r\n                <td align=\"right\" style=\"color: green;\"><b>Descuento: {{current.descuento.toFixed(2)}} USD</b></td>\r\n              </tr>\r\n              <tr>\r\n                <td align=\"right\" style=\"border-top: solid 1px #000;\"><b>Total: {{current.total.toFixed(2)}} USD</b></td>\r\n              </tr>\r\n            </table>\r\n          </td>\r\n        </tr>\r\n      </table>\r\n      <div style=\"text-align: center;\">\r\n        <ion-button *ngIf=\"!editando\"\r\n          fill=\"outline\" (click)=\"agregar()\">Agregar</ion-button>\r\n      </div>\r\n    </div>\r\n    <ion-item-divider>\r\n      <ion-label>\r\n        Facturas de Distribuidor\r\n      </ion-label>\r\n    </ion-item-divider>\r\n    <!-- Facturas -->\r\n    <div>\r\n      <div>\r\n        <ion-item-sliding #slidingItem *ngFor=\"let f of current.facturas\">\r\n          <ion-item>\r\n            <div style=\"width: 100%;\">\r\n              <table width=\"100%\">\r\n                <tr>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Fecha:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{f.fecha.substring(0,10)}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Num Factura</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{f.numFactura}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Num Pedido</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{f.numPedido}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Valor(Sin Iva):</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          <b>{{f.valor.toFixed(2)}} USD</b>\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                </tr>\r\n              </table>\r\n            </div>\r\n          </ion-item>\r\n          <ion-item-options *ngIf=\"!viewingOrder\">\r\n            <ion-item-option (click)=\"editFactura(f)\">\r\n              Editar\r\n            </ion-item-option>\r\n            <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrarFactura(f)\">\r\n              Borrar\r\n            </ion-item-option>\r\n          </ion-item-options>\r\n        </ion-item-sliding>\r\n        \r\n      </div>\r\n      <div style=\"text-align: center;\">\r\n        <ion-button *ngIf=\"!editandoFactura\"\r\n          fill=\"outline\" (click)=\"agregarFactura()\">Agregar</ion-button>\r\n      </div>\r\n    </div>  \r\n    <ion-item-divider>\r\n      <ion-label>\r\n        Observaciones o Comentarios\r\n      </ion-label>\r\n    </ion-item-divider>\r\n    <ion-item>\r\n      <ion-textarea [(ngModel)]=\"current.observaciones\" placeholder=\"Observaciones\"></ion-textarea>\r\n    </ion-item>  \r\n  </ion-item-group>\r\n  <!-- Guardar -->\r\n  <div style=\"text-align: center;\">\r\n    <ion-button class=\"boton\" (click)=\"guardar()\">Guardar OffLine</ion-button>\r\n  </div>\r\n</div>\r\n<!-- Agregar Linea -->\r\n<div *ngIf=\"editando\">\r\n  <app-search-combo [data]=\"articulos\"\r\n    [(selectedItem)]=\"currentLinea.articulo\"\r\n    label=\"Producto\"></app-search-combo>\r\n    <ion-item *ngIf=\"currentLinea.articulo\">\r\n      <ion-label>PVF(Sin Iva): {{currentLinea.articulo.precio}} USD</ion-label>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label>Cantidad:</ion-label>\r\n      <ion-input type=\"number\" [(ngModel)]=\"currentLinea.cantidad\" (ionChange)=\"setSubtotal()\"></ion-input>\r\n    </ion-item>\r\n    <ion-item>\r\n    <ion-label>Bonificación:</ion-label>\r\n    <ion-input type=\"number\" [(ngModel)]=\"currentLinea.bonificacion\"></ion-input>\r\n  </ion-item>\r\n  <ion-item>\r\n    <ion-label>% Descuento:</ion-label>\r\n    <ion-input type=\"number\" [(ngModel)]=\"currentLinea.porcentajeDescuento\" (ionChange)=\"setSubtotal()\"></ion-input>\r\n  </ion-item>\r\n  <ion-item *ngIf=\"currentLinea.subtotal\">\r\n    <ion-label>Subtotal: {{currentLinea.subtotal.toFixed(2)}} USD</ion-label>\r\n  </ion-item>\r\n  <ion-item *ngIf=\"currentLinea.descuento\">\r\n    <ion-label>Descuento: {{currentLinea.descuento.toFixed(2)}} USD</ion-label>\r\n  </ion-item>\r\n  <ion-item *ngIf=\"currentLinea.total\">\r\n    <ion-label>Total: {{currentLinea.total.toFixed(2)}} USD</ion-label>\r\n  </ion-item>\r\n    <div style=\"text-align: center;\">\r\n      <ion-button fill=\"outline\" (click)=\"guardarArticulo()\">Aceptar</ion-button>\r\n      <ion-button fill=\"outline\" (click)=\"cancelar()\">Cancelar</ion-button>\r\n    </div>\r\n</div>\r\n<!-- Agregar Factura -->\r\n<div *ngIf=\"editandoFactura\">\r\n  <app-date label=\"Fecha Factura\" [(dateValue)]=\"currentFactura.fecha\"></app-date>\r\n  <ion-item>\r\n    <ion-label position=\"floating\">Num. Factura Distribuidor:</ion-label>\r\n    <ion-input [(ngModel)]=\"currentFactura.numFactura\"></ion-input>\r\n  </ion-item>\r\n  <ion-item>\r\n    <ion-label position=\"floating\">Num. Pedido Distribuidor:</ion-label>\r\n    <ion-input [(ngModel)]=\"currentFactura.numPedido\"></ion-input>\r\n  </ion-item>\r\n  <ion-item>\r\n      <ion-label position=\"floating\">Valor Facturado (Sin Iva):</ion-label>\r\n      <ion-input type=\"number\" [(ngModel)]=\"currentFactura.valor\"></ion-input>\r\n  </ion-item>\r\n  <div style=\"text-align: center;\">\r\n      <ion-button fill=\"outline\" (click)=\"guardarFactura()\">Aceptar</ion-button>\r\n      <ion-button fill=\"outline\" (click)=\"cancelarFactura()\">Cancelar</ion-button>\r\n  </div>\r\n</div>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_vmf_pedido_pedido-routing_module_ts.js.map