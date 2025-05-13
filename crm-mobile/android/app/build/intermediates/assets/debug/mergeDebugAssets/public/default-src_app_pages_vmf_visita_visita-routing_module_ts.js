"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_pages_vmf_visita_visita-routing_module_ts"],{

/***/ 10354:
/*!***********************************************************!*\
  !*** ./src/app/pages/vmf/visita/visita-routing.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VisitaPageRoutingModule": () => (/* binding */ VisitaPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _visita_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./visita.page */ 80037);




const routes = [
    {
        path: '',
        component: _visita_page__WEBPACK_IMPORTED_MODULE_0__.VisitaPage
    },
    {
        path: 'analisis-pre-visita',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_vmf_visita_analisis-pre-visita_analisis-pre-visita_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./analisis-pre-visita/analisis-pre-visita.module */ 42461)).then(m => m.AnalisisPreVisitaPageModule)
    }
];
let VisitaPageRoutingModule = class VisitaPageRoutingModule {
};
VisitaPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], VisitaPageRoutingModule);



/***/ }),

/***/ 80037:
/*!*************************************************!*\
  !*** ./src/app/pages/vmf/visita/visita.page.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VisitaPage": () => (/* binding */ VisitaPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _visita_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./visita.page.html?ngResource */ 90730);
/* harmony import */ var _visita_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./visita.page.scss?ngResource */ 89112);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/visitaServices */ 92444);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_representanteServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/representanteServices */ 92857);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);












let VisitaPage = class VisitaPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, route, notificacionService, representanteService, actionSheetController, headerService, catalogService, visitaService) {
        super(ac);
        this.route = route;
        this.notificacionService = notificacionService;
        this.representanteService = representanteService;
        this.actionSheetController = actionSheetController;
        this.headerService = headerService;
        this.catalogService = catalogService;
        this.visitaService = visitaService;
        this.rutasBuscador = [];
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'visitasPendientes') {
                this.setVisitasPendientes();
            }
        });
        this.headerService.onPageChanged().subscribe(path => {
            if (path === '/tabs/registrarVisitaDetalle') { //cuando se navegue a la página de detalle
                this.representanteService.setCurrentVisita(this.currentVisita);
            }
        });
    }
    ngOnInit() {
        if (!src_app_services_representanteServices__WEBPACK_IMPORTED_MODULE_4__.RepresentanteServices.currentVisitador)
            this.representanteService.setcurrentVisitador();
        this.setVisitasPendientes();
    }
    onRutaBuscadaSelected(e) {
        if (this.rutaEncontrada)
            this.diaSeleccionado = this.rutaEncontrada.dia;
    }
    setVisitasPendientes() {
        this.porVisitar = this.catalogService.getCatalogByName('visitasPendientes');
        if (this.porVisitar && this.porVisitar.cicloActual && this.porVisitar.cicloActual.name)
            this.numCiclo = this.porVisitar.cicloActual.name.toLowerCase().replace('ciclo', '');
        this.setDataBuscador();
        this.diaSeleccionado = this.porVisitar.cicloActual.diaCicloActual;
    }
    setDataBuscador() {
        this.rutasBuscador = [];
        if (!this.porVisitar || !this.porVisitar.diasCiclo)
            return;
        this.porVisitar.diasCiclo.forEach(dc => {
            if (dc.rutas) {
                dc.rutas.forEach(ruta => {
                    const index = this.rutasBuscador.findIndex(p => p.unidadVisita == ruta.unidadVisita);
                    if (index == -1) { //si no lo encontró
                        ruta.dia = dc.dia;
                        this.rutasBuscador.push(ruta);
                    }
                });
            }
        });
        this.rutasBuscador.forEach(r => r.name = r.unidadVisita);
    }
    visitar(ruta) {
        //this.registrarVisita(ruta);
        this.showMenuVisita(ruta);
    }
    analisisPreVisita(ruta) {
        src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_2__.VisitaServices.currentRuta = ruta;
        this.route.navigateByUrl('tabs/analisisPreVisita');
    }
    showMenuVisita(ruta) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            let menus = [
                {
                    text: 'Análisis Pre-Visita',
                    handler: () => {
                        this.analisisPreVisita(ruta);
                    }
                },
                {
                    text: 'Registrar Visita',
                    handler: () => {
                        this.registrarVisita(ruta);
                    }
                },
                {
                    text: 'Abrir Ubicación en Maps',
                    handler: () => {
                        this.abrirMaps(ruta);
                    }
                }
            ];
            let actionSheet = yield this.actionSheetController.create({
                header: 'Menu  Visita',
                cssClass: 'my-custom-class',
                buttons: menus,
            });
            yield actionSheet.present();
        });
    }
    abrirMaps(ruta) {
        const urlMapa = 'https://www.google.com/maps?q=' + ruta.latitud + ',' + ruta.longitud;
        window.open(urlMapa, '_blank');
    }
    registrarVisita(ruta) {
        this.currentVisita = {
            idRepresentante: src_app_services_representanteServices__WEBPACK_IMPORTED_MODULE_4__.RepresentanteServices.currentVisitador.id,
            ciclo: this.porVisitar.cicloActual.name,
            idCiclo: this.porVisitar.cicloActual.id,
            idRuta: ruta.idRuta,
            idUnidadVisita: ruta.idUnidadVisita,
            diaCicloActual: this.porVisitar.cicloActual.diaCicloActual,
            idUnidad: ruta.idUnidadVisita,
            unidadVisita: ruta.unidadVisita,
            tipoUnidad: ruta.tipo,
            lineas: []
        };
        this.route.navigateByUrl('tabs/registrarVisitaDetalle'); //en la subscripcion de headerServices se inyecta el valor 
    }
    hacerPedido(ruta) {
        console.log('hacer pedido');
    }
};
VisitaPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.AlertController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.Router },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_7__.NotificationServices },
    { type: src_app_services_representanteServices__WEBPACK_IMPORTED_MODULE_4__.RepresentanteServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.ActionSheetController },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_5__.HeaderServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_6__.CatalogServices },
    { type: src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_2__.VisitaServices }
];
VisitaPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-visita',
        template: _visita_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_visita_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], VisitaPage);



/***/ }),

/***/ 89112:
/*!**************************************************************!*\
  !*** ./src/app/pages/vmf/visita/visita.page.scss?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = "h3 > ion-icon {\n  height: 30px;\n  width: 30px;\n  color: #1b7ffcff;\n  padding-right: 10px;\n}\n\n.item-green {\n  --ion-background-color: rgb(211, 245, 211);\n}\n\nion-content {\n  --background: #f9f9f9;\n  padding-top: 10px;\n}\n\nion-item-divider {\n  --background: #0c1548;\n  color: white;\n  /* Texto blanco */\n}\n\nion-grid {\n  padding: 0px;\n}\n\nion-col {\n  padding: 10px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\nion-col > div {\n  background-color: #fff;\n  color: #0c1548;\n  border-radius: 15px;\n  padding: 10px;\n  width: 100px;\n  height: 100px;\n  border: solid 0.3px #eeebeb;\n  text-align: center;\n}\n\n.titulo {\n  font-size: 50px;\n  font-weight: 800;\n  text-align: center;\n}\n\n.subtitulo {\n  font-size: 10px;\n  font-weight: lighter;\n  text-align: center;\n}\n\n.scrollable-div {\n  height: 100%;\n  overflow-y: scroll;\n  -webkit-overflow-scrolling: touch;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInZpc2l0YS5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFDSjs7QUFDQTtFQUNBLDBDQUFBO0FBRUE7O0FBQUE7RUFDRSxxQkFBQTtFQUNBLGlCQUFBO0FBR0Y7O0FBREE7RUFDSSxxQkFBQTtFQUNBLFlBQUE7RUFBYyxpQkFBQTtBQUtsQjs7QUFIQTtFQUNJLFlBQUE7QUFNSjs7QUFKRTtFQUNFLGFBQUE7RUFDQSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtBQU9KOztBQUxFO0VBQ0Usc0JBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSwyQkFBQTtFQUNBLGtCQUFBO0FBUUo7O0FBTkU7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQVNKOztBQVBFO0VBQ0UsZUFBQTtFQUNBLG9CQUFBO0VBQ0Esa0JBQUE7QUFVSjs7QUFSRTtFQUNFLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlDQUFBO0FBV0oiLCJmaWxlIjoidmlzaXRhLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImgzID4gaW9uLWljb24ge1xyXG4gICAgaGVpZ2h0OiAzMHB4O1xyXG4gICAgd2lkdGg6IDMwcHg7XHJcbiAgICBjb2xvcjogIzFiN2ZmY2ZmO1xyXG4gICAgcGFkZGluZy1yaWdodDogMTBweDtcclxufVxyXG4uaXRlbS1ncmVlbiB7XHJcbi0taW9uLWJhY2tncm91bmQtY29sb3I6IHJnYigyMTEsIDI0NSwgMjExKTtcclxufVxyXG5pb24tY29udGVudHtcclxuICAtLWJhY2tncm91bmQ6ICNmOWY5Zjk7XHJcbiAgcGFkZGluZy10b3A6IDEwcHg7XHJcbn1cclxuaW9uLWl0ZW0tZGl2aWRlciB7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMwYzE1NDg7XHJcbiAgICBjb2xvcjogd2hpdGU7IC8qIFRleHRvIGJsYW5jbyAqL1xyXG59XHJcbmlvbi1ncmlke1xyXG4gICAgcGFkZGluZzogMHB4O1xyXG4gIH1cclxuICBpb24tY29sIHtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyOztcclxuICB9XHJcbiAgaW9uLWNvbCA+IGRpdntcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XHJcbiAgICBjb2xvcjojMGMxNTQ4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTVweDtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICB3aWR0aDogMTAwcHg7XHJcbiAgICBoZWlnaHQ6IDEwMHB4O1xyXG4gICAgYm9yZGVyOiBzb2xpZCAwLjNweCAjZWVlYmViO1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIH1cclxuICAudGl0dWxve1xyXG4gICAgZm9udC1zaXplOiA1MHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICB9XHJcbiAgLnN1YnRpdHVsb3tcclxuICAgIGZvbnQtc2l6ZTogMTBweDtcclxuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIH1cclxuICAuc2Nyb2xsYWJsZS1kaXYge1xyXG4gICAgaGVpZ2h0OiAxMDAlOyAvL0RlZmluZSBsYSBhbHR1cmEgZGVsIGRpdlxyXG4gICAgb3ZlcmZsb3cteTogc2Nyb2xsOyAvLyBIYWJpbGl0YSBlbCBzY3JvbGwgdmVydGljYWxcclxuICAgIC13ZWJraXQtb3ZlcmZsb3ctc2Nyb2xsaW5nOiB0b3VjaDsgLy8gQXNlZ3VyYSB1biBzY3JvbGwgc3VhdmUgZW4gZGlzcG9zaXRpdm9zIHTDoWN0aWxlcyBcclxuICB9XHJcbiAgIl19 */";

/***/ }),

/***/ 90730:
/*!**************************************************************!*\
  !*** ./src/app/pages/vmf/visita/visita.page.html?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-grid>\r\n    <ion-row>\r\n      <ion-col style=\"padding-left: 20px;\">\r\n        <div> \r\n          <span class=\"subtitulo\">Ciclo</span><br>\r\n          <span class=\"titulo\">{{numCiclo}}</span>\r\n        </div>\r\n      </ion-col>\r\n      <ion-col>\r\n        <div>\r\n          <span class=\"subtitulo\">Día</span><br>\r\n          <span class=\"titulo\">{{porVisitar.cicloActual.diaCicloActual}}</span>\r\n        </div>\r\n      </ion-col>\r\n    </ion-row>\r\n  </ion-grid>\r\n  <ion-item-divider>\r\n    <ion-label>\r\n      Unidades por Visitar:\r\n    </ion-label>\r\n  </ion-item-divider>\r\n  <app-search-combo [data]=\"rutasBuscador\"\r\n  [(selectedItem)]=\"rutaEncontrada\"\r\n    label=\"Unidad\"\r\n    (selectedItemChange)=\"onRutaBuscadaSelected($event)\"></app-search-combo>\r\n  <div class=\"scrollable-div\">\r\n    <ion-accordion-group [value]=\"diaSeleccionado\">\r\n      <ion-accordion [value]=\"diaCiclo.dia\" *ngFor=\"let diaCiclo of porVisitar.diasCiclo\">\r\n        <ion-item slot=\"header\" color=\"light\" >\r\n          <ion-badge slot=\"end\">{{diaCiclo.rutas.length}}</ion-badge>\r\n          <ion-label><b>Día: {{diaCiclo.dia}}</b></ion-label>\r\n        </ion-item>\r\n        <ion-list slot=\"content\" >\r\n          <ion-item *ngFor=\"let r of diaCiclo.rutas\" [ngClass]=\"{'item-green': rutaEncontrada && r.unidadVisita==rutaEncontrada.name}\">\r\n            <ion-label>\r\n              <h3 *ngIf=\"r.tipo=='medico'\"><ion-icon src=\"../../../../assets/img/vmf/medico.svg\"></ion-icon>{{r.unidadVisita}}</h3>\r\n              <h3 *ngIf=\"r.tipo=='farmacia'\"><ion-icon src=\"../../../../assets/img/vmf/farmacia.svg\"></ion-icon>{{r.unidadVisita}}</h3>\r\n              <p style=\"text-wrap: wrap;\">{{r.direccion}}</p>\r\n            </ion-label>\r\n            <ion-button  (click)=\"visitar(r)\" fill=\"outline\" color=\"success\" slot=\"end\">\r\n              <ion-icon slot=\"start\" name=\"car\"></ion-icon>\r\n              Visitar\r\n            </ion-button>\r\n          </ion-item>\r\n        </ion-list>\r\n      </ion-accordion>\r\n    </ion-accordion-group>\r\n  </div>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_vmf_visita_visita-routing_module_ts.js.map