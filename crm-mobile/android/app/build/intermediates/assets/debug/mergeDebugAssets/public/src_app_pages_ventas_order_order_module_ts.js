"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_ventas_order_order_module_ts"],{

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

/***/ 57203:
/*!************************************************************!*\
  !*** ./src/app/pages/ventas/order/order-routing.module.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderPageRoutingModule": () => (/* binding */ OrderPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);
/* harmony import */ var _order_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./order.page */ 77902);





const routes = [
    {
        path: '',
        component: _order_page__WEBPACK_IMPORTED_MODULE_1__.OrderPage
    }
];
let OrderPageRoutingModule = class OrderPageRoutingModule {
};
OrderPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forChild(routes)],
        declarations: [src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_0__.SearchComboComponent],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
    })
], OrderPageRoutingModule);



/***/ }),

/***/ 99755:
/*!****************************************************!*\
  !*** ./src/app/pages/ventas/order/order.module.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderPageModule": () => (/* binding */ OrderPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _order_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./order-routing.module */ 57203);
/* harmony import */ var _order_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./order.page */ 77902);
/* harmony import */ var src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/client-info/client-info.module */ 3842);
/* harmony import */ var src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/loading/loading.module */ 39017);
/* harmony import */ var src_app_components_product_info_product_info_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/product-info/product-info.component */ 9346);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);











let OrderPageModule = class OrderPageModule {
};
OrderPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonicModule,
            _order_routing_module__WEBPACK_IMPORTED_MODULE_0__.OrderPageRoutingModule,
            src_app_components_client_info_client_info_module__WEBPACK_IMPORTED_MODULE_2__.ClientInfoModule,
            src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_3__.LoadingModule
        ],
        declarations: [_order_page__WEBPACK_IMPORTED_MODULE_1__.OrderPage, src_app_components_product_info_product_info_component__WEBPACK_IMPORTED_MODULE_4__.ProductInfoComponent, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_5__.SearchComboComponent]
    })
], OrderPageModule);



/***/ }),

/***/ 77902:
/*!**************************************************!*\
  !*** ./src/app/pages/ventas/order/order.page.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrderPage": () => (/* binding */ OrderPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _order_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./order.page.html?ngResource */ 39279);
/* harmony import */ var _order_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./order.page.scss?ngResource */ 60890);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../basePage */ 94552);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/msg/orderMsg */ 48763);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/orderServices */ 30891);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/services/tabServices */ 30884);
















let OrderPage = class OrderPage extends _basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(a, catalogService, cs, orderService, notificationService, storageService, route, hs, tabService) {
        super(a);
        this.a = a;
        this.catalogService = catalogService;
        this.cs = cs;
        this.orderService = orderService;
        this.notificationService = notificationService;
        this.storageService = storageService;
        this.route = route;
        this.hs = hs;
        this.tabService = tabService;
        this.order = new src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.Order();
        this.editing = false;
        this.searchingProduct = false;
        this.editingCacheOrder = false;
        this.viewingOrder = false;
        this.viewProduct = true;
        this.orderItem = new src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.OrderItem();
        this.orderService.onClearCurrentOrder().subscribe(() => {
            this.order = new src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.Order();
            this.editing = true;
            this.searchingProduct = true;
            this.editingCacheOrder = false;
            this.orderItem = new src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.OrderItem();
        });
        this.orderService.onSendOrderToEdit().subscribe(me => {
            this.setOrderFromCache(me.order, me.cacheType);
        });
        this.cs.onSelectMenuItem().subscribe(menuItemTitle => {
            this.viewProduct = true;
        });
        this.hs.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/order') {
                console.log(this.editing);
                this.editing = false;
            }
        });
        this.cs.onSelectedClient().subscribe(me => {
            console.log(me);
            console.log(this.selectedProduct);
            this.editing = false;
            this.selectedProduct = null;
        });
        this.initForm();
    }
    ngOnInit() {
        //cuando dejan una orden a medias y se regresan al menu de cliente
        this.cs.onSelectedClient().subscribe(client => this.initForm());
    }
    initForm() {
        //to view order to edit
        let call = this.storageService.onValueArrived().subscribe(orderToEdit => {
            call.unsubscribe();
            if (orderToEdit)
                this.setOrderFromCache(orderToEdit, src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eCacheOrderType.Edit);
            //to view syncroniced Order
            let call2 = this.storageService.onValueArrived().subscribe(orderToView => {
                call2.unsubscribe();
                if (orderToView)
                    this.setOrderFromCache(orderToView, src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eCacheOrderType.View);
            });
            this.storageService.prepareGetObject('orderToView');
        });
        this.storageService.prepareGetObject('orderToEdit');
    }
    setOrderFromCache(cacheOrder, cacheOrderType) {
        this.viewProduct = true;
        this.editing = false;
        if (!cacheOrder) {
            this.order = new src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.Order();
            this.setCacheOrderState(cacheOrderType, false);
        }
        else {
            console.log('ojo!! esta accion oculta la barra de productos!!');
            //cuando la orden está en modo lectura no es viable
            //agregar mas productos
            if (cacheOrderType == src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eCacheOrderType.View)
                this.viewProduct = false;
            if (cacheOrderType == src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eCacheOrderType.Edit)
                this.viewingOrder = false;
            this.order = JSON.parse(JSON.stringify(cacheOrder));
            this.setCacheOrderState(cacheOrderType, true);
            this.editing = false;
            this.searchingProduct = false;
        }
    }
    setCacheOrderState(cacheOrderType, state) {
        switch (cacheOrderType) {
            case src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eCacheOrderType.Edit:
                this.editingCacheOrder = state;
                break;
            case src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eCacheOrderType.View:
                this.viewingOrder = state;
                break;
        }
    }
    onProductSelected(product) {
        //if(this.editing)
        //  return;
        if (this.existProductOnLines(product)) {
            this.show('Ya esta registrado este producto, edítelo en su lugar!!');
            return;
        }
        this.initOrderItemBySelectedProduct(product);
        this.orderAction = src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.Add;
        this.setButtonText();
        this.editing = true;
    }
    initOrderItemBySelectedProduct(product) {
        console.log(product);
        this.orderItem.CodArticulo = product.id;
        this.orderItem.productName = product.name;
        this.orderItem.price = product.price;
        this.orderItem.stock = product.stock;
        console.log(this.orderItem);
    }
    validOrderItem() {
        if (!this.orderItem.CantSolicitada || this.orderItem.CantSolicitada == 0) {
            this.show("La cantidad Solicitada es requerida !!", 'Advertencia');
            return false;
        }
        if (this.orderItem.CantBonificacion && this.orderItem.CantBonificacion > this.orderItem.CantSolicitada) {
            this.show("La Cantidad de Bonificación no puede ser mayor a la Cantidad Solicitada !!", 'Advertencia');
            return false;
        }
        return true;
    }
    valid() {
        if (!this.cs.selectedClient) {
            this.show("No se ha seleccionado cliente para la orden");
            return false;
        }
        return true;
    }
    saveOrderLine() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.orderItem);
            if (this.validOrderItem()) {
                this.orderItem.itemCssClass = '';
                this.orderItem.subtotal = this.orderItem.price * this.orderItem.CantSolicitada;
                if (this.orderItem.stock < this.getCantBruta())
                    this.orderItem.itemCssClass = 'outOfStock';
                this.saveOrderItem();
                this.orderService.isEditing = true; //to prevent lost data of current order
                this.viewingOrder = false;
                yield this.saveOrder(true); //to prevent accidentally exit order form from user
                this.editing = false;
            }
        });
    }
    saveOrder(invokedFromOrderLine = false) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            console.log('saveOrder');
            if (!this.order.key)
                this.order.setUniqueKey();
            yield this.saveOrderOnCache(invokedFromOrderLine);
            if (!invokedFromOrderLine) {
                this.show("Pedido Guardado Correctamente. Recuerde sincronizarlo para que se envíe a planta central!!");
                this.goToClientMenu();
            }
        });
    }
    saveOrderItem() {
        switch (this.orderAction) {
            case src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.Add:
                this.addOrderItem();
                break;
            case src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.Edit:
                this.editOrderItem();
                break;
        }
        this.orderAction = src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.None;
        this.backToOrder();
    }
    getCantBruta() {
        if (!this.orderItem.CantBonificacion)
            this.orderItem.CantBonificacion = 0;
        return this.orderItem.CantSolicitada + this.orderItem.CantBonificacion;
    }
    setButtonText() {
        switch (this.orderAction) {
            case src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.Add:
                this.saveText = "Agregar";
                break;
            case src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.Edit:
                this.saveText = "Modificar";
                break;
        }
    }
    addOrderItem() {
        this.orderItem.key = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__.StringUtils.getUnicKey();
        this.order.Lines.push(this.orderItem);
        console.log(this.order);
    }
    editOrderItem() {
        const index = this.order.Lines.findIndex(o => o.key == this.orderItem.key);
        this.order.Lines[index] = JSON.parse(JSON.stringify(this.orderItem));
    }
    existProductOnLines(product) {
        if (this.order && this.order.Lines && this.order.Lines.length > 0) {
            for (let o of this.order.Lines) {
                if (o.CodArticulo == product.id) {
                    return true;
                }
            }
        }
        return false;
    }
    deleteOrderItem(orderItem) {
        const indexToRemove = this.order.Lines.findIndex(o => o.key == orderItem.key);
        this.order.Lines.splice(indexToRemove, 1);
        this.calcTotalOrder();
    }
    prepareToEditOrderItem(orderItem, slidingItem) {
        this.editing = true;
        this.selectedProduct = this.getProductByOrderItem(orderItem);
        slidingItem.close();
        this.orderItem = JSON.parse(JSON.stringify(orderItem));
        this.orderAction = src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.eOrderItemAction.Edit;
        this.setButtonText();
    }
    getProductByOrderItem(orderItem) {
        const products = this.catalogService.getCatalogByName('products');
        let ms = products.filter(p => p.id == orderItem.CodArticulo).shift();
        return ms;
    }
    saveOrderOnCache(invokedFromOrderLine) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__awaiter)(this, void 0, void 0, function* () {
            console.log('saveOrderOnCache');
            if (this.valid()) {
                console.log('saveOrderOnCache valid');
                this.order.CodCliente = this.cs.selectedClient.id;
                this.order.client = this.cs.selectedClient.name;
                if (!this.order.orderDate)
                    this.order.orderDate = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_5__.StringUtils.getCurrentDate(); //only to new orders
                yield this.notificationService.saveItemOnCache(this.order, 'orders');
                this.orderService.isEditing = false; //allow to change page without risk of lost order data
                if (this.editingCacheOrder) {
                    this.removeOrderToUpdateFromCache();
                }
                else {
                    if (!invokedFromOrderLine)
                        this.initForm();
                }
            }
        });
    }
    removeOrderToUpdateFromCache() {
        let call = this.orderService.onRemoveOrderToUpdateFromCache().subscribe(() => {
            call.unsubscribe();
            this.initForm();
        });
        this.orderService.removeOrderToUpdateFromCache();
    }
    goToClientMenu() {
        let call = this.orderService.onRemoveOrderToUpdateFromCache().subscribe(() => {
            call.unsubscribe();
            this.initForm();
            this.route.navigateByUrl('tabs/client');
        });
        this.orderService.removeOrderToUpdateFromCache();
    }
    backToOrder() {
        this.editing = false;
        this.orderItem = new src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_4__.OrderItem();
        this.calcTotalOrder();
    }
    calcTotalOrder() {
        this.order.total = 0;
        this.order.totalWithOutStock = 0;
        this.order.totalWithStock = 0;
        this.order.Lines.forEach(line => {
            if (line.itemCssClass == '') //when has stock
                this.order.totalWithStock += line.subtotal;
            else
                this.order.totalWithOutStock += line.subtotal;
        });
        this.order.total = this.order.totalWithOutStock + this.order.totalWithStock;
    }
};
OrderPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.AlertController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_9__.CatalogServices },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_3__.ClientServices },
    { type: src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_6__.OrderServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_8__.NotificationServices },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_10__.StorageServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_14__.Router },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_7__.HeaderServices },
    { type: src_app_services_tabServices__WEBPACK_IMPORTED_MODULE_11__.TabServices }
];
OrderPage = (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_15__.Component)({
        selector: 'app-order',
        template: _order_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_order_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], OrderPage);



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

/***/ 60890:
/*!***************************************************************!*\
  !*** ./src/app/pages/ventas/order/order.page.scss?ngResource ***!
  \***************************************************************/
/***/ ((module) => {

module.exports = ".orderItem {\n  font-size: 12px;\n  text-align: center;\n  padding-left: 10px;\n  padding-right: 10px;\n  font-weight: lighter;\n}\n\n.orderItemHeader {\n  font-size: 14px;\n  text-align: center;\n}\n\n.productName {\n  font-size: 14px;\n}\n\n.productInfo {\n  font-size: 12px;\n  font-weight: lighter;\n}\n\n.outOfStock {\n  color: red;\n}\n\n.subTotalNoStock {\n  text-align: right;\n  padding-right: 32px;\n  font-size: 14px;\n  color: red;\n}\n\n.subTotalStock {\n  text-align: right;\n  font-size: 14px;\n  padding-right: 32px;\n}\n\n.total {\n  text-align: right;\n  padding-right: 32px;\n  border-top: solid 1px #000000;\n  padding-bottom: 15px;\n  padding-top: 10px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm9yZGVyLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxvQkFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0FBRUo7O0FBQUE7RUFDSSxlQUFBO0FBR0o7O0FBREE7RUFDSSxlQUFBO0VBQ0Esb0JBQUE7QUFJSjs7QUFGQTtFQUNJLFVBQUE7QUFLSjs7QUFIQTtFQUNJLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0EsVUFBQTtBQU1KOztBQUpBO0VBQ0ksaUJBQUE7RUFDQSxlQUFBO0VBQ0EsbUJBQUE7QUFPSjs7QUFMQTtFQUNJLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2QkFBQTtFQUNBLG9CQUFBO0VBQ0EsaUJBQUE7QUFRSiIsImZpbGUiOiJvcmRlci5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIub3JkZXJJdGVte1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxMHB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogMTBweDtcclxuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xyXG59XHJcbi5vcmRlckl0ZW1IZWFkZXJ7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuLnByb2R1Y3ROYW1le1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG59XHJcbi5wcm9kdWN0SW5mb3tcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xyXG59XHJcbi5vdXRPZlN0b2Nre1xyXG4gICAgY29sb3I6IHJlZDtcclxufVxyXG4uc3ViVG90YWxOb1N0b2Nre1xyXG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAzMnB4O1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgY29sb3I6IHJlZDtcclxufVxyXG4uc3ViVG90YWxTdG9ja3tcclxuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogMzJweDtcclxufVxyXG4udG90YWx7XHJcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDMycHg7XHJcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggIzAwMDAwMDtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxNXB4O1xyXG4gICAgcGFkZGluZy10b3A6IDEwcHg7XHJcbn0iXX0= */";

/***/ }),

/***/ 26981:
/*!********************************************************************************!*\
  !*** ./src/app/components/search-combo/search-combo.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "\r\n<table cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">\r\n  <tr *ngIf=\"showSearchBar || (showLabel && !selectedItemString)\">\r\n    <td width=\"100%\">\r\n      <ion-searchbar #searchbar *ngIf=\"this.data.length>0\" [placeholder]=\"label\" animated=\"false\"\r\n        (ionChange)=\"search($event);\" (click)=\"mostrarTodos()\" (ionClear)=\"cancel($event)\" show-clear-button=\"never\"></ion-searchbar>   \r\n    </td>\r\n  </tr>\r\n  <tr *ngIf=\"selectedItemString\">\r\n    <td class=\"seleccionado\">\r\n      <b>{{label}}: </b><span>{{selectedItemString}}</span>\r\n      <ion-icon *ngIf=\"selectedItemString\" name=\"trash-outline\" (click)=\"borrarSeleccionado()\"></ion-icon>\r\n    </td>\r\n  </tr>\r\n</table>\r\n<ion-list *ngIf=\"this.data && this.data.length>0 && dataResp && dataResp.length>0\">\r\n  <ion-item *ngFor=\"let item of dataResp\" (click)=\"selectItem(item);\">\r\n    <ion-label class=\"ion-text-wrap\">\r\n      <ion-text color=\"primary\">\r\n        <h3>{{item.name}}</h3>\r\n      </ion-text>\r\n    </ion-label>\r\n  </ion-item>\r\n</ion-list>";

/***/ }),

/***/ 39279:
/*!***************************************************************!*\
  !*** ./src/app/pages/ventas/order/order.page.html?ngResource ***!
  \***************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <app-product-info  \r\n     (onProductSelected)=\"onProductSelected($event)\"\r\n     [product]=\"selectedProduct\"\r\n     [clearSelectedProduct]=\"!editing\">\r\n  </app-product-info>\r\n  <ion-list *ngIf=\"editing\">\r\n    <ion-item>\r\n      <ion-label>Cantidad Solicitada:</ion-label>\r\n      <ion-input type=\"number\" min=\"0\" [(ngModel)]=\"orderItem.CantSolicitada\"></ion-input>\r\n    </ion-item>\r\n    <ion-item>\r\n      <ion-label>Cantidad Bonificación:</ion-label>\r\n      <ion-input type=\"number\" min=\"0\" [(ngModel)]=\"orderItem.CantBonificacion\"></ion-input>\r\n    </ion-item>\r\n    <ion-list style=\"text-align: center;\">\r\n      <ion-button (click)=\"saveOrderLine();\">{{saveText}}</ion-button>\r\n      <ion-button (click)=\"backToOrder();\">Cancelar</ion-button>\r\n    </ion-list>\r\n  </ion-list>\r\n  <ion-item-group *ngIf=\"order.Lines && order.Lines.length>0 && !editing\">\r\n    <ion-item-divider>\r\n      <ion-label>Cliente</ion-label>\r\n    </ion-item-divider>\r\n    <div style=\"padding-top:20px\">\r\n      <app-client-info  [client]=\"cs.selectedClient\"></app-client-info>\r\n    </div>\r\n    <ion-item-divider>\r\n      <ion-label>Detalle</ion-label>\r\n    </ion-item-divider>\r\n    <ion-item-sliding #slidingItem *ngFor=\"let l of this.order.Lines\">\r\n      <ion-item>\r\n        <div [class]=\"l.itemCssClass\" style=\"width: 100%;\">\r\n          <table width=\"100%\">\r\n            <tr>\r\n              <td width=\"60%\">\r\n                <table>\r\n                  <tr>\r\n                    <td class=\"productName\">{{l.productName}}</td>\r\n                  </tr>\r\n                  <tr>\r\n                    <td class=\"productInfo\">{{l.CodArticulo}} (USD {{l.price.toFixed(2)}})</td>\r\n                  </tr>\r\n                </table>\r\n              </td>\r\n              <td valign=\"top\">\r\n                <table>\r\n                  <tr>\r\n                    <td class=\"orderItemHeader\">Cantidad:</td>\r\n                  </tr>\r\n                  <tr>\r\n                    <td class=\"orderItem\" >\r\n                      {{l.CantSolicitada}}{{l.CantBonificacion>0?'+'+l.CantBonificacion:''}}\r\n                    </td>\r\n                  </tr>\r\n                </table>\r\n              </td>\r\n              <td valign=\"top\">\r\n                <table>\r\n                  <tr>\r\n                    <td class=\"orderItemHeader\" width=\"100%\">Total:</td>\r\n                  </tr>\r\n                  <tr>\r\n                    <td class=\"orderItem\">\r\n                      USD {{l.subtotal.toFixed(2)}}\r\n                    </td>\r\n                  </tr>\r\n                </table>\r\n              </td>\r\n            </tr>\r\n          </table>\r\n        </div>\r\n      </ion-item>\r\n      <ion-item-options *ngIf=\"!viewingOrder\">\r\n        <ion-item-option (click)=\"prepareToEditOrderItem(l, slidingItem)\">\r\n          Editar\r\n        </ion-item-option>\r\n        <ion-item-option style=\"background-color: red;\" (click)=\"deleteOrderItem(l)\">\r\n          Borrar\r\n        </ion-item-option>\r\n      </ion-item-options>\r\n    </ion-item-sliding>\r\n    <div style=\"padding-top: 15px;\">\r\n      <table align=\"right\">\r\n        <tr *ngIf=\"order.totalWithOutStock>0\">\r\n          <td class=\"subTotalStock\">\r\n            SubTotal con stock: USD {{order.totalWithStock.toFixed(2)}}\r\n          </td>\r\n        </tr>\r\n        <tr *ngIf=\"order.totalWithOutStock>0\" >\r\n          <td class=\"subTotalNoStock\">\r\n            SubTotal sin stock: USD {{order.totalWithOutStock.toFixed(2)}}\r\n          </td>\r\n        </tr>\r\n        <tr>\r\n          <td class=\"total\">\r\n            <b>Total: USD {{order.total.toFixed(2)}}</b>\r\n          </td>\r\n        </tr>\r\n      </table>\r\n    </div>\r\n    <ion-item-divider>\r\n      <ion-label>Comentarios del pedido</ion-label>\r\n    </ion-item-divider>\r\n    <ion-item>\r\n      <ion-textarea [(ngModel)]=\"order.Comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\r\n    </ion-item>\r\n    <div style=\"padding-top: 40px;\"></div>\r\n    <ion-button *ngIf=\"!viewingOrder\" expand=\"block\" fill=\"clear\" (click)=\"saveOrder();\">Guardar Pedido Offline</ion-button>\r\n  </ion-item-group>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_ventas_order_order_module_ts.js.map