"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_client_client_module_ts"],{

/***/ 41459:
/*!*************************************************************!*\
  !*** ./src/app/components/menu-item/menu-item.component.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MenuItemComponent": () => (/* binding */ MenuItemComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _menu_item_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./menu-item.component.html?ngResource */ 61478);
/* harmony import */ var _menu_item_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu-item.component.scss?ngResource */ 25599);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 52816);





let MenuItemComponent = class MenuItemComponent {
    constructor(router) {
        this.router = router;
    }
    ngOnInit() { }
    goTo() {
        this.router.navigateByUrl(this.url);
    }
};
MenuItemComponent.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router }
];
MenuItemComponent.propDecorators = {
    iconName: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    iconImg: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    name: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    subtitle: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    description: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }],
    url: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Input }]
};
MenuItemComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-menu-item',
        template: _menu_item_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_menu_item_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], MenuItemComponent);



/***/ }),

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

/***/ 67320:
/*!*******************************************************!*\
  !*** ./src/app/pages/client/client-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClientPageRoutingModule": () => (/* binding */ ClientPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _client_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./client.page */ 8952);




const routes = [
    {
        path: '',
        component: _client_page__WEBPACK_IMPORTED_MODULE_0__.ClientPage,
    }
];
let ClientPageRoutingModule = class ClientPageRoutingModule {
};
ClientPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ClientPageRoutingModule);



/***/ }),

/***/ 54373:
/*!***********************************************!*\
  !*** ./src/app/pages/client/client.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClientPageModule": () => (/* binding */ ClientPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _client_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./client-routing.module */ 67320);
/* harmony import */ var _client_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./client.page */ 8952);
/* harmony import */ var src_app_components_menu_item_menu_item_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/menu-item/menu-item.component */ 41459);
/* harmony import */ var src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/client-info/client-info.module */ 3842);
/* harmony import */ var src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/loading/loading.module */ 39017);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);











let ClientPageModule = class ClientPageModule {
};
ClientPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonicModule,
            _client_routing_module__WEBPACK_IMPORTED_MODULE_0__.ClientPageRoutingModule,
            src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_3__.ClientInfoModule,
            src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_4__.LoadingModule,
        ],
        declarations: [_client_page__WEBPACK_IMPORTED_MODULE_1__.ClientPage, src_app_components_menu_item_menu_item_component__WEBPACK_IMPORTED_MODULE_2__.MenuItemComponent, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_5__.SearchComboComponent]
    })
], ClientPageModule);



/***/ }),

/***/ 8952:
/*!*********************************************!*\
  !*** ./src/app/pages/client/client.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClientPage": () => (/* binding */ ClientPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _client_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./client.page.html?ngResource */ 33482);
/* harmony import */ var _client_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./client.page.scss?ngResource */ 39977);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/orderServices */ 30891);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var src_app_services_carteraServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/carteraServices */ 3857);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var _awesome_cordova_plugins_location_accuracy_ngx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @awesome-cordova-plugins/location-accuracy/ngx */ 59427);
/* harmony import */ var src_app_services_socioNegocioServices__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/services/socioNegocioServices */ 14374);















let ClientPage = class ClientPage extends _basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, cs, orderService, carteraService, catalogServices, route, storageService, userService, clientService, locationAcc, socioNegocioService) {
        super(ac);
        this.ac = ac;
        this.cs = cs;
        this.orderService = orderService;
        this.carteraService = carteraService;
        this.catalogServices = catalogServices;
        this.route = route;
        this.storageService = storageService;
        this.userService = userService;
        this.clientService = clientService;
        this.locationAcc = locationAcc;
        this.socioNegocioService = socioNegocioService;
        this.clients = [];
        this.viewVisit = false;
        this.slideOpts = {
            initialSlide: 0,
            speed: 400
        };
        this.loadClients();
        this.setUrlPlanPuntos();
        catalogServices.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'clients') {
                this.loadClients();
            }
        });
    }
    ngOnInit() { }
    loadClients() {
        this.clients = this.catalogServices.getCatalogByName('clients');
        // se incluye la metadata en el nombre
        this.clients.forEach(c => {
            if (c.comercialName)
                c.name += ' (' + c.comercialName + ')';
            if (c.directions) {
                c.name += ' [';
                var i = 0;
                c.directions.forEach(d => {
                    if (i > 0)
                        c.name += ', ';
                    c.name += d.city;
                    i++;
                });
                c.name += ']';
            }
        });
    }
    setUrlPlanPuntos() {
        this.clientService.onSelectedClient().subscribe(c => {
            //se asigna la url para el plan puntos
            this.urlPlanPuntos = 'http://app.jbp.com.ec/participantesPuntos?idVendedor=';
            //this.urlPlanPuntos = 'http://localhost:4200/participantesPuntos?idVendedor=';
            this.urlPlanPuntos += this.userService.currentUser.IdVendor;
            this.urlPlanPuntos += "&rucCliente=" + c.ruc;
        });
    }
    onClientSelected(client) {
        console.log(client);
        this.clientService.selectedClient = client;
        this.showClientInfo = true;
        this.clearClientValues();
        this.showMenu = false;
        this.viewVisit = true;
        this.socioNegocioService.getVentasYPuntos(client.rucPrincipal).subscribe(me => {
            this.ponerInfoPlanPuntos(me);
        }, error => {
            console.log(error);
            if (error && error.message)
                this.show(error.message);
        });
    }
    ponerInfoPlanPuntos(me) {
        if (me) {
            this.clientService.selectedClient.ventas = me.ventas;
            this.clientService.selectedClient.puntos = me.puntos;
            let cupoMes = 0;
            if (this.clientService.selectedClient.metaCompras && this.clientService.selectedClient.metaCompras > 0)
                cupoMes = this.clientService.selectedClient.metaCompras / 12;
            this.clientService.selectedClient.paraCumplirMeta = cupoMes;
            if (me.ventas && this.clientService.selectedClient.metaCompras && cupoMes > 0) {
                this.clientService.selectedClient.paraCumplirMeta = (cupoMes) - me.ventas;
                if (this.clientService.selectedClient.paraCumplirMeta < 0)
                    this.clientService.selectedClient.paraCumplirMeta = 0;
            }
        }
    }
    clearClientValues() {
        this.clearCacheOrders('orderToView');
        this.clearCacheOrders('orderToEdit');
    }
    clearCacheOrders(orderObj) {
        let call = this.storageService.onObjRemoved().subscribe(() => {
            call.unsubscribe();
        });
        this.storageService.removeObject(orderObj);
    }
    visit() {
        this.showMenu = true;
        this.viewVisit = false;
        this.showClientInfo = false;
        this.sendLocation();
    }
    sendLocation() {
        //TO DO: traer posición geografica
        this.getCurrentPosition();
    }
    getCurrentPosition() {
        /*const coordinates = await Geolocation.getCurrentPosition();
        if(coordinates && coordinates.coords){
          this.lat = coordinates.coords.latitude;
          this.lon = coordinates.coords.longitude;
        }
        console.log('Client GeoPosition', coordinates);*/
        console.log('por implementar registrar gps');
    }
    goTo(url, pageTitle) {
        switch (pageTitle) {
            case 'Pedido':
                this.orderService.clearCurrentOrder();
                break;
            case 'Cartera':
                this.carteraService.clickCartera();
                break;
        }
        this.route.navigateByUrl(url);
        this.cs.selectMenuItem(pageTitle);
    }
    underConstruction() {
        this.show('En construccion');
        this.route.navigateByUrl('tabs/client');
    }
};
ClientPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.AlertController },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__.ClientServices },
    { type: src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_5__.OrderServices },
    { type: src_app_services_carteraServices__WEBPACK_IMPORTED_MODULE_7__.CarteraServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_12__.Router },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_6__.StorageServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__.UserServices },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_4__.ClientServices },
    { type: _awesome_cordova_plugins_location_accuracy_ngx__WEBPACK_IMPORTED_MODULE_9__.LocationAccuracy },
    { type: src_app_services_socioNegocioServices__WEBPACK_IMPORTED_MODULE_10__.SocioNegocioServices }
];
ClientPage = (0,tslib__WEBPACK_IMPORTED_MODULE_13__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_14__.Component)({
        selector: 'app-client',
        template: _client_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_client_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ClientPage);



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

/***/ 25599:
/*!**************************************************************************!*\
  !*** ./src/app/components/menu-item/menu-item.component.scss?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJtZW51LWl0ZW0uY29tcG9uZW50LnNjc3MifQ== */";

/***/ }),

/***/ 77246:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "ion-icon {\n  color: #0073ff;\n}\n\n.seleccionado {\n  padding-left: 15px;\n  font-size: 13px;\n  font-weight: lighter;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNlYXJjaC1jb21iby5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGNBQUE7QUFDSjs7QUFDQTtFQUNJLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLG9CQUFBO0FBRUoiLCJmaWxlIjoic2VhcmNoLWNvbWJvLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWljb257XHJcbiAgICBjb2xvcjogIzAwNzNmZjtcclxufVxyXG4uc2VsZWNjaW9uYWRve1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxNXB4O1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGxpZ2h0ZXI7XHJcbn0iXX0= */";

/***/ }),

/***/ 39977:
/*!**********************************************************!*\
  !*** ./src/app/pages/client/client.page.scss?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

module.exports = ".menuMobile {\n  display: inline;\n}\n\n.menuTablet {\n  display: none;\n}\n\n@media (min-width: 700px) {\n  .menuMobile {\n    display: none;\n  }\n\n  .menuTablet {\n    display: inline;\n  }\n}\n\na, a:hover, a:focus, a:active {\n  text-decoration: none;\n  color: inherit;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNsaWVudC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxlQUFBO0FBQ0o7O0FBQ0E7RUFDRSxhQUFBO0FBRUY7O0FBQUE7RUFDQztJQUFjLGFBQUE7RUFJYjs7RUFIRDtJQUFjLGVBQUE7RUFPYjtBQUNGOztBQU5BO0VBQ0UscUJBQUE7RUFDQSxjQUFBO0FBUUYiLCJmaWxlIjoiY2xpZW50LnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5tZW51TW9iaWxlIHtcclxuICAgIGRpc3BsYXk6IGlubGluZTtcclxufVxyXG4ubWVudVRhYmxldCB7XHJcbiAgZGlzcGxheTogbm9uZTtcclxufVxyXG5AbWVkaWEgKG1pbi13aWR0aDogNzAwcHgpIHtcclxuIC5tZW51TW9iaWxlIHsgZGlzcGxheTogbm9uZTsgfVxyXG4gLm1lbnVUYWJsZXQgeyBkaXNwbGF5OiBpbmxpbmU7IH1cclxufVxyXG5hLCBhOmhvdmVyLCBhOmZvY3VzLCBhOmFjdGl2ZSB7XHJcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG4gIGNvbG9yOiBpbmhlcml0O1xyXG59Il19 */";

/***/ }),

/***/ 61478:
/*!**************************************************************************!*\
  !*** ./src/app/components/menu-item/menu-item.component.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = "<ion-card (click)=\"goTo();\">\r\n  <ion-card-header style=\"text-align: center;\">\r\n    <ion-card-subtitle>{{subtitle}}</ion-card-subtitle>\r\n    <ion-card-title>{{name}}</ion-card-title>\r\n  </ion-card-header>\r\n\r\n  <ion-card-content>\r\n    <table>\r\n      <tr>\r\n        <td align=\"center\">\r\n          <ion-icon *ngIf=\"iconName\" style=\"zoom:10.0; color:rgb(5, 26, 83)\" name=\"{{iconName}}\"></ion-icon>\r\n          <img *ngIf=\"iconImg\" src=\"{{iconImg}}\" style=\"width: 150px;\">\r\n        </td>\r\n      </tr>\r\n      <tr>\r\n        <td style=\"width: 300px; text-align: center;\">\r\n          {{description}}\r\n        </td>\r\n      </tr>\r\n    </table>\r\n  </ion-card-content>\r\n</ion-card>\r\n\r\n";

/***/ }),

/***/ 26981:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "\r\n<table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n  <tr *ngIf=\"showSearchBar || (showLabel && !selectedItemString)\">\r\n    <td width=\"100%\">\r\n      <ion-searchbar #searchbar *ngIf=\"this.data.length>0\" [placeholder]=\"label\" animated=\"false\"\r\n        (ionChange)=\"search($event);\" (click)=\"mostrarTodos()\" (ionClear)=\"cancel($event)\" show-clear-button=\"never\"></ion-searchbar>   \r\n    </td>\r\n  </tr>\r\n  <tr *ngIf=\"selectedItemString\">\r\n    <td class=\"seleccionado\">\r\n      <b>{{label}}: </b><span>{{selectedItemString}}</span>\r\n      <ion-icon *ngIf=\"selectedItemString\" name=\"trash-outline\" (click)=\"borrarSeleccionado()\"></ion-icon>\r\n    </td>\r\n  </tr>\r\n</table>\r\n<ion-list *ngIf=\"this.data && this.data.length>0 && dataResp && dataResp.length>0\">\r\n  <ion-item *ngFor=\"let item of dataResp\" (click)=\"selectItem(item);\">\r\n    <ion-label class=\"ion-text-wrap\">\r\n      <ion-text color=\"primary\">\r\n        <h3>{{item.name}}</h3>\r\n      </ion-text>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-list>";

/***/ }),

/***/ 33482:
/*!**********************************************************!*\
  !*** ./src/app/pages/client/client.page.html?ngResource ***!
  \**********************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-search-combo [data]=\"this.clients\"\r\n    (selectedItemChange)=\"onClientSelected($event)\"\r\n    label=\"Cliente\" showSearchBar=\"true\"></app-search-combo>\r\n  <div style=\"height: 30px;\"></div>\r\n  <app-client-info *ngIf=\"this.clientService.selectedClient\" [client]=\"this.clientService.selectedClient\" [showDetailInfo]=\"showClientInfo\"></app-client-info>\r\n  <!--app-search-client (onClick)=\"onClientSelected($event)\"></app-search-client-->\r\n  <div class=\"menuMobile\">\r\n    <ion-slides *ngIf=\"showMenu\" pager=\"true\"  [options]=\"slideOpts\">\r\n      <ion-slide>\r\n        <app-menu-item iconName=\"search-outline\" (click)=\"goTo('tabs/cartera','Cartera')\"  \r\n          name=\"Cartera\" subtitle=\"Información de cartera\"\r\n          description=\"Vea información detallada de cartera del cliente: Facturas con deuda, Notas de crédito, Cheques Protestados, etc\"></app-menu-item>\r\n      </ion-slide>\r\n      <ion-slide>\r\n        <app-menu-item iconName=\"cart\" (click)=\"goTo('tabs/order','Pedido')\"\r\n          name=\"Pedido\" subtitle=\"Toma de pedidos del cliente\"\r\n          description=\"Realice los pedidos de productos requeridos por el cliente, registre bonificaciones y valide stock\"></app-menu-item>\r\n      </ion-slide>\r\n      <ion-slide>\r\n        <a href=\"{{this.urlPlanPuntos}}\">\r\n          <app-menu-item iconName=\"gift-outline\" \r\n            name=\"Plan Puntos\" subtitle=\"Información del plan puntos\"\r\n            description=\"Revice información del estado de puntos del participante, cuanto le falta para cumplir la meta de compras del mes, etc.\">\r\n          </app-menu-item>    \r\n        </a>\r\n        \r\n      </ion-slide>\r\n    </ion-slides>\r\n  </div>\r\n  <div class=\"menuTablet\">\r\n    <table align=\"center\" *ngIf=\"showMenu\">\r\n      <tr>\r\n        <td>\r\n          <app-menu-item iconImg=\"../../../assets/img/cartera.svg\" (click)=\"goTo('/tabs/cartera','Cartera')\"  \r\n          name=\"Cartera\" subtitle=\"Información de cartera\"\r\n          description=\"Vea información detallada de cartera del cliente: Facturas con deuda, Notas de crédito, Cheques Protestados, etc\"></app-menu-item>\r\n        </td>\r\n        <td>\r\n          <app-menu-item iconImg=\"../../../assets/img/pedido.svg\" (click)=\"goTo('/tabs/order','Pedido')\"\r\n          name=\"Pedido\" subtitle=\"Toma de pedidos del cliente\"\r\n          description=\"Realice los pedidos de productos requeridos por el cliente, registre bonificaciones y valide stock\"></app-menu-item>\r\n        </td>\r\n      </tr>\r\n      <tr>\r\n        <td>\r\n          <a href=\"{{this.urlPlanPuntos}}\" target=\"blank\">\r\n            <app-menu-item iconImg=\"../../../assets/img/puntos.svg\" \r\n              name=\"Plan Puntos\" subtitle=\"Información del plan puntos\"\r\n              description=\"Revice información del estado de puntos del participante, cuanto le falta para cumplir la meta de compras del mes, etc.\"></app-menu-item>\r\n          </a>\r\n        </td>\r\n      </tr>\r\n    </table>\r\n  </div>\r\n  <ion-fab *ngIf=\"viewVisit\" vertical=\"bottom\" horizontal=\"end\" slot=\"fixed\">\r\n    <ion-fab-button>\r\n      <ion-fab-button (click)=\"visit();\"><ion-icon name=\"pin\"></ion-icon></ion-fab-button>\r\n    </ion-fab-button>\r\n  </ion-fab>\r\n  \r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_client_client_module_ts.js.map