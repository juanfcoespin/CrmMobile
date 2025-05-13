"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_vmf_componentes_contenedor-ficheros_contenedor-ficheros_module_ts"],{

/***/ 13277:
/*!*************************************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/contenedor-ficheros/contenedor-ficheros-routing.module.ts ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ContenedorFicherosPageRoutingModule": () => (/* binding */ ContenedorFicherosPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _contenedor_ficheros_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./contenedor-ficheros.page */ 2246);




const routes = [
    {
        path: '',
        component: _contenedor_ficheros_page__WEBPACK_IMPORTED_MODULE_0__.ContenedorFicherosPage
    }
];
let ContenedorFicherosPageRoutingModule = class ContenedorFicherosPageRoutingModule {
};
ContenedorFicherosPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ContenedorFicherosPageRoutingModule);



/***/ }),

/***/ 899:
/*!*****************************************************************************************!*\
  !*** ./src/app/pages/vmf/componentes/contenedor-ficheros/contenedor-ficheros.module.ts ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ContenedorFicherosPageModule": () => (/* binding */ ContenedorFicherosPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _contenedor_ficheros_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./contenedor-ficheros-routing.module */ 13277);
/* harmony import */ var _contenedor_ficheros_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./contenedor-ficheros.page */ 2246);
/* harmony import */ var _fichero_fichero_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../fichero/fichero.component */ 57214);








let ContenedorFicherosPageModule = class ContenedorFicherosPageModule {
};
ContenedorFicherosPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _contenedor_ficheros_routing_module__WEBPACK_IMPORTED_MODULE_0__.ContenedorFicherosPageRoutingModule
        ],
        declarations: [_contenedor_ficheros_page__WEBPACK_IMPORTED_MODULE_1__.ContenedorFicherosPage, _fichero_fichero_component__WEBPACK_IMPORTED_MODULE_2__.FicheroComponent]
    })
], ContenedorFicherosPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_pages_vmf_componentes_contenedor-ficheros_contenedor-ficheros_module_ts.js.map