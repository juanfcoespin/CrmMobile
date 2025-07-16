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

module.exports = "h3 > ion-icon {\n  height: 30px;\n  width: 30px;\n  color: #1b7ffcff;\n  padding-right: 10px;\n}\n\n.item-green {\n  --ion-background-color: rgb(211, 245, 211);\n}\n\nion-content {\n  --background: #f9f9f9;\n  padding-top: 10px;\n}\n\nion-item-divider {\n  --background: #0c1548;\n  color: white;\n  /* Texto blanco */\n}\n\nion-grid {\n  padding: 0px;\n}\n\nion-col {\n  padding: 10px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\nion-col > div {\n  background-color: #fff;\n  color: #0c1548;\n  border-radius: 15px;\n  padding: 10px;\n  width: 100px;\n  height: 100px;\n  border: solid 0.3px #eeebeb;\n  text-align: center;\n}\n\n.titulo {\n  font-size: 50px;\n  font-weight: 800;\n  text-align: center;\n}\n\n.subtitulo {\n  font-size: 10px;\n  font-weight: lighter;\n  text-align: center;\n}\n\n.scrollable-div {\n  height: 100%;\n  overflow-y: scroll;\n  -webkit-overflow-scrolling: touch;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInZpc2l0YS5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFDSjs7QUFDQTtFQUNBLDBDQUFBO0FBRUE7O0FBQUE7RUFDRSxxQkFBQTtFQUNBLGlCQUFBO0FBR0Y7O0FBREE7RUFDSSxxQkFBQTtFQUNBLFlBQUE7RUFBYyxpQkFBQTtBQUtsQjs7QUFIQTtFQUNJLFlBQUE7QUFNSjs7QUFKRTtFQUNFLGFBQUE7RUFDQSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtBQU9KOztBQUxFO0VBQ0Usc0JBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSwyQkFBQTtFQUNBLGtCQUFBO0FBUUo7O0FBTkU7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQVNKOztBQVBFO0VBQ0UsZUFBQTtFQUNBLG9CQUFBO0VBQ0Esa0JBQUE7QUFVSjs7QUFSRTtFQUNFLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlDQUFBO0FBV0oiLCJmaWxlIjoidmlzaXRhLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImgzID4gaW9uLWljb24ge1xuICAgIGhlaWdodDogMzBweDtcbiAgICB3aWR0aDogMzBweDtcbiAgICBjb2xvcjogIzFiN2ZmY2ZmO1xuICAgIHBhZGRpbmctcmlnaHQ6IDEwcHg7XG59XG4uaXRlbS1ncmVlbiB7XG4tLWlvbi1iYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMjExLCAyNDUsIDIxMSk7XG59XG5pb24tY29udGVudHtcbiAgLS1iYWNrZ3JvdW5kOiAjZjlmOWY5O1xuICBwYWRkaW5nLXRvcDogMTBweDtcbn1cbmlvbi1pdGVtLWRpdmlkZXIge1xuICAgIC0tYmFja2dyb3VuZDogIzBjMTU0ODtcbiAgICBjb2xvcjogd2hpdGU7IC8qIFRleHRvIGJsYW5jbyAqL1xufVxuaW9uLWdyaWR7XG4gICAgcGFkZGluZzogMHB4O1xuICB9XG4gIGlvbi1jb2wge1xuICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyOztcbiAgfVxuICBpb24tY29sID4gZGl2e1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gICAgY29sb3I6IzBjMTU0ODtcbiAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgIHBhZGRpbmc6IDEwcHg7XG4gICAgd2lkdGg6IDEwMHB4O1xuICAgIGhlaWdodDogMTAwcHg7XG4gICAgYm9yZGVyOiBzb2xpZCAwLjNweCAjZWVlYmViO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuICAudGl0dWxve1xuICAgIGZvbnQtc2l6ZTogNTBweDtcbiAgICBmb250LXdlaWdodDogODAwO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuICAuc3VidGl0dWxve1xuICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICBmb250LXdlaWdodDogbGlnaHRlcjtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIH1cbiAgLnNjcm9sbGFibGUtZGl2IHtcbiAgICBoZWlnaHQ6IDEwMCU7IC8vRGVmaW5lIGxhIGFsdHVyYSBkZWwgZGl2XG4gICAgb3ZlcmZsb3cteTogc2Nyb2xsOyAvLyBIYWJpbGl0YSBlbCBzY3JvbGwgdmVydGljYWxcbiAgICAtd2Via2l0LW92ZXJmbG93LXNjcm9sbGluZzogdG91Y2g7IC8vIEFzZWd1cmEgdW4gc2Nyb2xsIHN1YXZlIGVuIGRpc3Bvc2l0aXZvcyB0w6FjdGlsZXMgXG4gIH1cbiAgIl19 */";

/***/ }),

/***/ 90730:
/*!**************************************************************!*\
  !*** ./src/app/pages/vmf/visita/visita.page.html?ngResource ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <ion-grid>\n    <ion-row>\n      <ion-col style=\"padding-left: 20px;\">\n        <div> \n          <span class=\"subtitulo\">Ciclo</span><br>\n          <span class=\"titulo\">{{numCiclo}}</span>\n        </div>\n      </ion-col>\n      <ion-col>\n        <div>\n          <span class=\"subtitulo\">Día</span><br>\n          <span class=\"titulo\">{{porVisitar.cicloActual.diaCicloActual}}</span>\n        </div>\n      </ion-col>\n    </ion-row>\n  </ion-grid>\n  <ion-item-divider>\n    <ion-label>\n      Unidades por Visitar:\n    </ion-label>\n  </ion-item-divider>\n  <app-search-combo [data]=\"rutasBuscador\"\n  [(selectedItem)]=\"rutaEncontrada\"\n    label=\"Unidad\"\n    (selectedItemChange)=\"onRutaBuscadaSelected($event)\"></app-search-combo>\n  <div class=\"scrollable-div\">\n    <ion-accordion-group [value]=\"diaSeleccionado\">\n      <ion-accordion [value]=\"diaCiclo.dia\" *ngFor=\"let diaCiclo of porVisitar.diasCiclo\">\n        <ion-item slot=\"header\" color=\"light\" >\n          <ion-badge slot=\"end\">{{diaCiclo.rutas.length}}</ion-badge>\n          <ion-label><b>Día: {{diaCiclo.dia}}</b></ion-label>\n        </ion-item>\n        <ion-list slot=\"content\" >\n          <ion-item *ngFor=\"let r of diaCiclo.rutas\" [ngClass]=\"{'item-green': rutaEncontrada && r.unidadVisita==rutaEncontrada.name}\">\n            <ion-label>\n              <h3 *ngIf=\"r.tipo=='medico'\"><ion-icon src=\"../../../../assets/img/vmf/medico.svg\"></ion-icon>{{r.unidadVisita}}</h3>\n              <h3 *ngIf=\"r.tipo=='farmacia'\"><ion-icon src=\"../../../../assets/img/vmf/farmacia.svg\"></ion-icon>{{r.unidadVisita}}</h3>\n              <p style=\"text-wrap: wrap;\">{{r.direccion}}</p>\n            </ion-label>\n            <ion-button  (click)=\"visitar(r)\" fill=\"outline\" color=\"success\" slot=\"end\">\n              <ion-icon slot=\"start\" name=\"car\"></ion-icon>\n              Visitar\n            </ion-button>\n          </ion-item>\n        </ion-list>\n      </ion-accordion>\n    </ion-accordion-group>\n  </div>\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_vmf_visita_visita-routing_module_ts.js.map