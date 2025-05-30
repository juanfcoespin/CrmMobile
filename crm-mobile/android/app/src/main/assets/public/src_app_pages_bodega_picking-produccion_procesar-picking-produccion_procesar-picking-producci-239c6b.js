"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_bodega_picking-produccion_procesar-picking-produccion_procesar-picking-producci-239c6b"],{

/***/ 48386:
/*!*******************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchComboComponent": () => (/* binding */ SearchComboComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _search_combo_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./search-combo.component.html?ngResource */ 26981);
/* harmony import */ var _search_combo_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./search-combo.component.scss?ngResource */ 77246);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_utils_arrayUtils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/utils/arrayUtils */ 98596);





let SearchComboComponent = class SearchComboComponent {
    constructor() {
        //el arreglo debe tener un miembro name sino da error
        this._data = [];
        this.showLabel = true;
        this.showSearchBar = false;
        this._selectedItem = {};
        this.selectedItemChange = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.onCancel = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
        this.dataResp = [];
    }
    get data() {
        return this._data;
    }
    set data(value) {
        this.dataResp = [];
        this._data = value;
    }
    get selectedItem() {
        return this._selectedItem;
    }
    set selectedItem(value) {
        if (!value) {
            this.encerarComponente();
            return;
        }
        if (value && value.name) {
            if (this._selectedItem && this._selectedItem.name == value.name)
                return;
            this.selectedItemString = value.name;
            //console.log(this.selectedItemString);
        }
        this.selectItem(value);
    }
    selectItem(item) {
        //console.log(item);
        this._selectedItem = item;
        if (item)
            this.selectedItemString = item.name;
        this.dataResp = [];
        this.selectedItemChange.emit(item);
    }
    borrarSeleccionado() {
        this.encerarComponente();
        this.selectItem(null);
        this.cancel(null);
    }
    encerarComponente() {
        this.selectedItemString = null;
        if (this.searchbar)
            this.searchbar.value = null;
    }
    ngOnInit() { }
    mostrarTodos() {
        if (this.clickMostrarTodos && this.dataResp && this.dataResp.length > 0) { //para que se quite la data al dar otra vez click en el searchbar
            this.dataResp = [];
            this.clickMostrarTodos = false;
            return;
        }
        this.clickMostrarTodos = true;
        if (!this.token) {
            //cuando hay muchos registros, toma los primeros 200 para que la app no se cuelgue
            this.dataResp = this.data.slice(0, 200);
        }
        else {
            this.searchByToken(this.token, this.data);
        }
    }
    search(e) {
        this.token = e.detail.value;
        if (!this.data)
            return;
        if (this.token && this.token != '')
            this.searchByToken(this.token, this.data);
        else
            this.dataResp = [];
    }
    searchByToken(token, data) {
        if (token && token != '') {
            this.dataResp = this.filter(token, data);
            this.dataResp = this.dataResp.sort((a, b) => {
                if (a.name > b.name)
                    return 1;
                return -1;
            });
        }
    }
    cancel(e) {
        //this.encerarComponente();
        this._selectedItem = {};
        this.dataResp = [];
        this.onCancel.emit();
    }
    filter(token, data) {
        let ms = [];
        token = token.toLocaleLowerCase();
        const matrixToken = token.split(' ');
        for (let item of data) {
            let strInToSearch = item.name;
            strInToSearch = strInToSearch.toLocaleLowerCase();
            if (src_app_utils_arrayUtils__WEBPACK_IMPORTED_MODULE_2__.ArrayUtils.contieneTokens(strInToSearch, matrixToken)) {
                ms.push(item);
            }
        }
        return ms;
    }
};
SearchComboComponent.ctorParameters = () => [];
SearchComboComponent.propDecorators = {
    data: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    showLabel: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    showSearchBar: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    label: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    formControlName: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    selectedItem: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    selectedItemChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }],
    onCancel: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Output }],
    searchbar: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.ViewChild, args: ['searchbar', { static: false },] }]
};
SearchComboComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-search-combo',
        template: _search_combo_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_search_combo_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], SearchComboComponent);



/***/ }),

/***/ 82432:
/*!*******************************************************************************************************************!*\
  !*** ./src/app/pages/bodega/picking-produccion/procesar-picking-produccion/procesar-picking-produccion.module.ts ***!
  \*******************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProcesarPickingProduccionPageModule": () => (/* binding */ ProcesarPickingProduccionPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _procesar_picking_produccion_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./procesar-picking-produccion-routing.module */ 58891);
/* harmony import */ var _procesar_picking_produccion_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./procesar-picking-produccion.page */ 99595);
/* harmony import */ var src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/loading/loading.module */ 39017);
/* harmony import */ var src_app_components_busca_bodega_busca_bodega_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/busca-bodega/busca-bodega.component */ 3393);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);
/* harmony import */ var src_app_components_server_notification_server_notification_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/components/server-notification/server-notification.component */ 55966);











let ProcesarPickingProduccionPageModule = class ProcesarPickingProduccionPageModule {
};
ProcesarPickingProduccionPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonicModule,
            _procesar_picking_produccion_routing_module__WEBPACK_IMPORTED_MODULE_0__.ProcesarPickingProduccionPageRoutingModule,
            src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_2__.LoadingModule
        ],
        declarations: [_procesar_picking_produccion_page__WEBPACK_IMPORTED_MODULE_1__.ProcesarPickingProduccionPage, src_app_components_busca_bodega_busca_bodega_component__WEBPACK_IMPORTED_MODULE_3__.BuscaBodegaComponent, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_4__.SearchComboComponent, src_app_components_server_notification_server_notification_component__WEBPACK_IMPORTED_MODULE_5__.ServerNotificationComponent]
    })
], ProcesarPickingProduccionPageModule);



/***/ }),

/***/ 98596:
/*!*************************************!*\
  !*** ./src/app/utils/arrayUtils.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ArrayUtils": () => (/* binding */ ArrayUtils)
/* harmony export */ });
/* harmony import */ var _stringUtils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stringUtils */ 93277);

class ArrayUtils {
    static contieneTokens(texto, matrixToken) {
        if (texto) {
            texto = texto.toLocaleLowerCase();
            texto = _stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.quitarTildes(texto);
        }
        for (let token of matrixToken) {
            if (token) {
                token = token.toLowerCase();
                token = _stringUtils__WEBPACK_IMPORTED_MODULE_0__.StringUtils.quitarTildes(token);
            }
            if (!texto.includes(token)) {
                return false;
            }
        }
        return true;
    }
    static OrderByLastFirst(me) {
        if (me != null && me.length > 1) {
            const tmpMe = Array.from(me); // se copia para no vaciar el objeto me
            const tmp = [];
            while (tmpMe.length > 0) {
                tmp.push(tmpMe.pop());
            }
            return tmp;
        }
        return me;
    }
}


/***/ }),

/***/ 77246:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "ion-icon {\n  color: #0073ff;\n}\n\n.seleccionado {\n  padding-left: 15px;\n  font-size: 13px;\n  font-weight: lighter;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNlYXJjaC1jb21iby5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGNBQUE7QUFDSjs7QUFDQTtFQUNJLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLG9CQUFBO0FBRUoiLCJmaWxlIjoic2VhcmNoLWNvbWJvLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWljb257XHJcbiAgICBjb2xvcjogIzAwNzNmZjtcclxufVxyXG4uc2VsZWNjaW9uYWRve1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxNXB4O1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGxpZ2h0ZXI7XHJcbn0iXX0= */";

/***/ }),

/***/ 26981:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "\r\n<table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n  <tr *ngIf=\"showSearchBar || (showLabel && !selectedItemString)\">\r\n    <td width=\"100%\">\r\n      <ion-searchbar #searchbar *ngIf=\"this.data.length>0\" [placeholder]=\"label\" animated=\"false\"\r\n        (ionChange)=\"search($event);\" (click)=\"mostrarTodos()\" (ionClear)=\"cancel($event)\" show-clear-button=\"never\"></ion-searchbar>   \r\n    </td>\r\n  </tr>\r\n  <tr *ngIf=\"selectedItemString\">\r\n    <td class=\"seleccionado\">\r\n      <b>{{label}}: </b><span>{{selectedItemString}}</span>\r\n      <ion-icon *ngIf=\"selectedItemString\" name=\"trash-outline\" (click)=\"borrarSeleccionado()\"></ion-icon>\r\n    </td>\r\n  </tr>\r\n</table>\r\n<ion-list *ngIf=\"this.data && this.data.length>0 && dataResp && dataResp.length>0\">\r\n  <ion-item *ngFor=\"let item of dataResp\" (click)=\"selectItem(item);\">\r\n    <ion-label class=\"ion-text-wrap\">\r\n      <ion-text color=\"primary\">\r\n        <h3>{{item.name}}</h3>\r\n      </ion-text>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-list>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_bodega_picking-produccion_procesar-picking-produccion_procesar-picking-producci-239c6b.js.map