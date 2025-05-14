"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_notification_notification_module_ts"],{

/***/ 29193:
/*!*****************************************************************!*\
  !*** ./src/app/components/cache-items/cache-items.component.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CacheItemsComponent": () => (/* binding */ CacheItemsComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _cache_items_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cache-items.component.html?ngResource */ 35619);
/* harmony import */ var _cache_items_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cache-items.component.scss?ngResource */ 27103);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_msg_NotificationMsg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/msg/NotificationMsg */ 38015);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/pagoServices */ 67225);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);













let CacheItemsComponent = class CacheItemsComponent extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, pagoServices, actionSheetController, catalogService, storageService, notificationService, route) {
        super(ac);
        this.ac = ac;
        this.pagoServices = pagoServices;
        this.actionSheetController = actionSheetController;
        this.catalogService = catalogService;
        this.storageService = storageService;
        this.notificationService = notificationService;
        this.route = route;
        this.busy = false;
        this.items = [];
        this.deleteItemPressed = false;
        this.idControl = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_8__.StringUtils.getUnicKey();
        this.notificationService.onShowMessage().subscribe(me => {
            //por que hay varias instancias del control en la página de notificaciones
            //si no se hace este control aparecen tantos mensajes como número de instancias
            if (me.idControl == this.idControl)
                this.show(me.msg);
        }); //only show when orders are sync
        this.notificationService.onBusy().subscribe(busy => this.busy = busy);
    }
    ngOnInit() { }
    imprimir(slidingItem, item) {
        slidingItem.close();
        console.log(item);
        this.route.navigateByUrl('tabs/printPago').then(() => {
            console.log(item);
            this.pagoServices.printRecibo(item);
        });
    }
    editItem(slidingItem, item) {
        slidingItem.close();
        if (!this.cacheName)
            return;
        if (!this.deleteItemPressed) { //for extrange razon when press delete, edit is invoked
            let cacheItemToEdit = new src_app_msg_NotificationMsg__WEBPACK_IMPORTED_MODULE_2__.CacheItemEdited();
            cacheItemToEdit.cacheName = this.cacheName;
            cacheItemToEdit.cacheItem = item;
            console.log(item);
            this.notificationService.editCacheItem(cacheItemToEdit);
        }
        this.deleteItemPressed = false;
    }
    deleteItem(slidingItem, item) {
        this.deleteItemPressed = true;
        this.presentActionSheet(slidingItem, item);
    }
    presentActionSheet(slidingItem, item) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            if (!this.cacheName)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            slidingItem.close();
                            console.log('delete');
                            this.notificationService.saveItemOnCache(item, this.cacheName, true);
                        }
                    }, {
                        text: 'Cancel',
                        icon: 'close',
                        role: 'cancel',
                        handler: () => {
                            slidingItem.close();
                        }
                    }]
            });
            yield actionSheet.present();
        });
    }
    selectAll(me) {
        var checked = me.detail.checked;
        this.items.forEach(item => {
            item.toSync = checked;
        });
    }
    syncItems() {
        const itemsToSync = this.items.filter(o => o.toSync);
        if (!itemsToSync || itemsToSync.length === 0) {
            this.show('Debe seleccionar al menos un item para sincronizar!!');
            return;
        }
        this.notificationService.syncItems(itemsToSync, this.cacheName, this.idControl);
    }
};
CacheItemsComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: src_app_services_pagoServices__WEBPACK_IMPORTED_MODULE_6__.PagoServices },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ActionSheetController },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_4__.CatalogServices },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_7__.StorageServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_5__.NotificationServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router }
];
CacheItemsComponent.propDecorators = {
    items: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_12__.Input }],
    cacheTitle: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_12__.Input }],
    cacheName: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_12__.Input }]
};
CacheItemsComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
        selector: 'app-cache-items',
        template: _cache_items_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_cache_items_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], CacheItemsComponent);



/***/ }),

/***/ 61350:
/*!*******************************************************************!*\
  !*** ./src/app/components/cache-orders/cache-orders.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CacheOrdersComponent": () => (/* binding */ CacheOrdersComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _cache_orders_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cache-orders.component.html?ngResource */ 50669);
/* harmony import */ var _cache_orders_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./cache-orders.component.scss?ngResource */ 78389);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/orderServices */ 30891);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/clientServices */ 94117);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/msg/orderMsg */ 48763);














let CacheOrdersComponent = class CacheOrdersComponent extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, actionSheetController, orderService, storageService, clientService, catalogService, notificationService, route) {
        super(ac);
        this.ac = ac;
        this.actionSheetController = actionSheetController;
        this.orderService = orderService;
        this.storageService = storageService;
        this.clientService = clientService;
        this.catalogService = catalogService;
        this.notificationService = notificationService;
        this.route = route;
        this.busy = false;
        this.orders = [];
        this.deleteOrderPressed = false;
    }
    ngOnInit() {
        this.setOrdersParamsByType();
    }
    setOrdersParamsByType() {
        this.orderService.onShowMessage().subscribe(msg => this.show(msg)); //only show when orders are sync
        this.orderService.onBusy().subscribe(busy => this.busy = busy);
    }
    selectAll(e) {
        let checked = e.detail.checked;
        this.orders.forEach(order => {
            order.toSync = checked;
        });
    }
    syncOrders() {
        this.orderService.syncOrders(this.orders);
    }
    editOrder(slidingItem, order) {
        if (!this.deleteOrderPressed) //for extrange razon when press delete edit is invoked
            this.orderService.showSelectedOrderOnOrderPage(slidingItem, order, 'orderToEdit', src_app_msg_orderMsg__WEBPACK_IMPORTED_MODULE_8__.eCacheOrderType.Edit);
        this.deleteOrderPressed = false;
    }
    deleteOrder(slidingItem, order) {
        this.deleteOrderPressed = true;
        this.presentActionSheet(slidingItem, order);
    }
    presentActionSheet(slidingItem, order) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__awaiter)(this, void 0, void 0, function* () {
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar esta orden?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            slidingItem.close();
                            console.log('delete');
                            this.orderService.removeOrderFromCache(order);
                        }
                    }, {
                        text: 'Cancel',
                        icon: 'close',
                        role: 'cancel',
                        handler: () => {
                            slidingItem.close();
                        }
                    }]
            });
            yield actionSheet.present();
        });
    }
};
CacheOrdersComponent.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.ActionSheetController },
    { type: src_app_services_orderServices__WEBPACK_IMPORTED_MODULE_3__.OrderServices },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_4__.StorageServices },
    { type: src_app_services_clientServices__WEBPACK_IMPORTED_MODULE_5__.ClientServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_6__.CatalogServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_7__.NotificationServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router }
];
CacheOrdersComponent.propDecorators = {
    orders: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_12__.Input }]
};
CacheOrdersComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_12__.Component)({
        selector: 'app-cache-orders',
        template: _cache_orders_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_cache_orders_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], CacheOrdersComponent);



/***/ }),

/***/ 38015:
/*!****************************************!*\
  !*** ./src/app/msg/NotificationMsg.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CacheItemEdited": () => (/* binding */ CacheItemEdited)
/* harmony export */ });
class CacheItemEdited {
}


/***/ }),

/***/ 54863:
/*!*******************************************************************!*\
  !*** ./src/app/pages/notification/notification-routing.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationPageRoutingModule": () => (/* binding */ NotificationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _notification_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification.page */ 95259);




const routes = [
    {
        path: '',
        component: _notification_page__WEBPACK_IMPORTED_MODULE_0__.NotificationPage
    }
];
let NotificationPageRoutingModule = class NotificationPageRoutingModule {
};
NotificationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], NotificationPageRoutingModule);



/***/ }),

/***/ 89770:
/*!***********************************************************!*\
  !*** ./src/app/pages/notification/notification.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationPageModule": () => (/* binding */ NotificationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _notification_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-routing.module */ 54863);
/* harmony import */ var _notification_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification.page */ 95259);
/* harmony import */ var src_app_components_cache_orders_cache_orders_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/cache-orders/cache-orders.component */ 61350);
/* harmony import */ var src_app_components_cache_items_cache_items_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/cache-items/cache-items.component */ 29193);
/* harmony import */ var src_app_components_server_notification_server_notification_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/server-notification/server-notification.component */ 55966);










let NotificationPageModule = class NotificationPageModule {
};
NotificationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule,
            _notification_routing_module__WEBPACK_IMPORTED_MODULE_0__.NotificationPageRoutingModule
        ],
        declarations: [_notification_page__WEBPACK_IMPORTED_MODULE_1__.NotificationPage, src_app_components_cache_orders_cache_orders_component__WEBPACK_IMPORTED_MODULE_2__.CacheOrdersComponent, src_app_components_server_notification_server_notification_component__WEBPACK_IMPORTED_MODULE_4__.ServerNotificationComponent, src_app_components_cache_items_cache_items_component__WEBPACK_IMPORTED_MODULE_3__.CacheItemsComponent]
    })
], NotificationPageModule);



/***/ }),

/***/ 95259:
/*!*********************************************************!*\
  !*** ./src/app/pages/notification/notification.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationPage": () => (/* binding */ NotificationPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _notification_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification.page.html?ngResource */ 45816);
/* harmony import */ var _notification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification.page.scss?ngResource */ 15116);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);






let NotificationPage = class NotificationPage {
    constructor(notificationService, headerService) {
        this.notificationService = notificationService;
        this.borrarLogServer = false;
        headerService.onPageChanged().subscribe(page => {
            //cada que cambia de página encera los logs del servidor
            this.borrarLogServer = true;
        });
    }
    ngOnInit() {
        //console.log(this.notificationService.pagos);
    }
    setClientId(clientId) {
        this.borrarLogServer = false;
        console.log(clientId);
        if (this.notificationService.pagos && this.notificationService.pagos.length > 0)
            this.notificationService.pagos[0].ClientId = clientId;
    }
    onLogClear(e) {
        this.borrarLogServer = false;
    }
};
NotificationPage.ctorParameters = () => [
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_3__.NotificationServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_2__.HeaderServices }
];
NotificationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-notification',
        template: _notification_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_notification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], NotificationPage);



/***/ }),

/***/ 27103:
/*!******************************************************************************!*\
  !*** ./src/app/components/cache-items/cache-items.component.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = "table > tbody > tr > td {\n  font-size: 11px;\n  padding-left: 10px;\n  padding-right: 10px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNhY2hlLWl0ZW1zLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFDSiIsImZpbGUiOiJjYWNoZS1pdGVtcy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbInRhYmxlPnRib2R5PnRyPnRke1xyXG4gICAgZm9udC1zaXplOiAxMXB4O1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxMHB4O1xyXG4gICAgcGFkZGluZy1yaWdodDogMTBweDtcclxufSJdfQ== */";

/***/ }),

/***/ 78389:
/*!********************************************************************************!*\
  !*** ./src/app/components/cache-orders/cache-orders.component.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "table > thead > th {\n  font-size: 14px;\n  text-align: center;\n}\n\ntable > tbody > tr > td {\n  font-size: 11px;\n  padding-left: 10px;\n  padding-right: 10px;\n}\n\n.orderItem {\n  border-top: solid 1px #c7c6c6;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNhY2hlLW9yZGVycy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGVBQUE7RUFDQSxrQkFBQTtBQUNKOztBQUNBO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFFSjs7QUFBQTtFQUNJLDZCQUFBO0FBR0oiLCJmaWxlIjoiY2FjaGUtb3JkZXJzLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsidGFibGU+dGhlYWQ+dGh7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxudGFibGU+dGJvZHk+dHI+dGR7XHJcbiAgICBmb250LXNpemU6IDExcHg7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDEwcHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMHB4O1xyXG59XHJcbi5vcmRlckl0ZW17XHJcbiAgICBib3JkZXItdG9wOiBzb2xpZCAxcHggcmdiKDE5OSwgMTk4LCAxOTgpO1xyXG59Il19 */";

/***/ }),

/***/ 15116:
/*!**********************************************************************!*\
  !*** ./src/app/pages/notification/notification.page.scss?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJub3RpZmljYXRpb24ucGFnZS5zY3NzIn0= */";

/***/ }),

/***/ 35619:
/*!******************************************************************************!*\
  !*** ./src/app/components/cache-items/cache-items.component.html?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = "<ion-list *ngIf=\"items && items.length>0\">\r\n  <ion-item-group>\r\n    <ion-item-divider>\r\n      <ion-label>\r\n        {{cacheTitle}}\r\n      </ion-label>\r\n    </ion-item-divider>\r\n    <ion-item>\r\n      <ion-checkbox (ionChange)=\"selectAll($event)\"></ion-checkbox>\r\n      <b>Seleccionar todos</b>\r\n    </ion-item>\r\n    <ion-item-sliding #slidingItem *ngFor=\"let item of items\">\r\n      <ion-item >\r\n        <table>\r\n          <tbody>\r\n            <tr>\r\n              <td>\r\n                <!--checked-->\r\n                <ion-checkbox [(ngModel)] =\"item.toSync\"></ion-checkbox>\r\n              </td>\r\n              <td *ngIf=\"item.CodCliente\">{{item.CodCliente}}<br>{{item.client}}</td>\r\n              <td *ngIf=\"item.col1\">{{item.col1}}</td>\r\n              <td *ngIf=\"item.col2\">{{item.col2}}</td>\r\n              <td *ngIf=\"item.col3\">{{item.col3}}</td>\r\n            </tr>\r\n          </tbody>\r\n        </table>\r\n      </ion-item>\r\n      <ion-item-options>\r\n        <ion-item-option *ngIf=\"cacheName=='pagos'\" (click)=\"imprimir(slidingItem, item)\">\r\n          Imprimir\r\n        </ion-item-option>\r\n        <!--ion-item-option *ngIf=\"cacheName!='pagos'\" (click)=\"editItem(slidingItem, item)\">\r\n          Editar\r\n        </ion-item-option-->\r\n        <ion-item-option (click)=\"editItem(slidingItem, item)\">\r\n          Editar\r\n        </ion-item-option>\r\n        <ion-item-option style=\"background-color: red;\" (click)=\"deleteItem(slidingItem, item)\">\r\n          Borrar\r\n        </ion-item-option>\r\n      </ion-item-options>\r\n    </ion-item-sliding>\r\n  </ion-item-group>\r\n  <ion-button expand=\"block\" fill=\"clear\" (click)=\"syncItems();\" [attr.disabled]=\"busy\">\r\n    <ion-spinner *ngIf=\"busy\" name=\"crescent\"></ion-spinner>\r\n    {{busy ? 'Sincronizado...' : 'Sincronizar'}}\r\n  </ion-button>\r\n</ion-list>";

/***/ }),

/***/ 50669:
/*!********************************************************************************!*\
  !*** ./src/app/components/cache-orders/cache-orders.component.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = "<ion-list *ngIf=\"orders && orders.length>0\">\r\n  <ion-item-group>\r\n    <ion-item-divider>\r\n      <ion-label>\r\n        Seleccione los Pedidos por Sincronizar\r\n      </ion-label>\r\n    </ion-item-divider>\r\n    <ion-item>\r\n      <ion-checkbox (ionChange)=\"selectAll($event)\"></ion-checkbox>\r\n      <b>Seleccionar todos</b>\r\n    </ion-item>\r\n    <ion-item-sliding #slidingItem *ngFor=\"let order of orders\">\r\n      <ion-item >\r\n        <table>\r\n          <tbody>\r\n            <tr>\r\n              <td>\r\n                <!--checked-->\r\n                <ion-checkbox [(ngModel)] =\"order.toSync\"></ion-checkbox>\r\n              </td>\r\n              <td>{{order.CodCliente}}<br>{{order.client}}</td>\r\n              <td>USD {{order.total.toFixed(2)}}</td>\r\n              <td>{{order.orderDate}}</td>\r\n            </tr>\r\n          </tbody>\r\n        </table>\r\n      </ion-item>\r\n      <ion-item-options (click)=\"editOrder(slidingItem, order)\">\r\n        <ion-item-option>\r\n          Editar\r\n        </ion-item-option>\r\n        <ion-item-option style=\"background-color: red;\" (click)=\"deleteOrder(slidingItem, order)\">\r\n          Borrar\r\n        </ion-item-option>\r\n      </ion-item-options>\r\n    </ion-item-sliding>\r\n  </ion-item-group>\r\n  <ion-button expand=\"block\" fill=\"clear\" (click)=\"syncOrders();\" [attr.disabled]=\"busy\">\r\n    <ion-spinner *ngIf=\"busy\" name=\"crescent\"></ion-spinner>\r\n    {{busy ? 'Sincronizado...' : 'Sincronizar'}}\r\n  </ion-button>\r\n</ion-list>\r\n\r\n";

/***/ }),

/***/ 45816:
/*!**********************************************************************!*\
  !*** ./src/app/pages/notification/notification.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n    <app-cache-orders [orders]=\"this.notificationService.orders\"></app-cache-orders>\r\n    <app-cache-items \r\n        [items]=\"this.notificationService.pagos\"\r\n        cacheName=\"pagos\"\r\n        cacheTitle=\"Seleccione los pagos a sincronizar\"></app-cache-items>\r\n    <app-cache-items \r\n        [items]=\"this.notificationService.reacciones\"\r\n        cacheName=\"reacciones\"\r\n        cacheTitle=\"Seleccione las reacciones de medicamentos a sincronizar\"></app-cache-items>\r\n    <app-cache-items \r\n        [items]=\"this.notificationService.visitas\"\r\n        cacheName=\"visitas\"\r\n        cacheTitle=\"Seleccione las visitas a sincronizar\"></app-cache-items>\r\n    <app-cache-items \r\n        [items]=\"this.notificationService.pedidos\"\r\n        cacheName=\"pedidos\"\r\n        cacheTitle=\"Seleccione los pedidos a sincronizar\"></app-cache-items>\r\n    <app-server-notification [(clear)]=\"borrarLogServer\" (onClear)=\"onLogClear($event)\" (onClientIdSetted)=\"setClientId($event)\"></app-server-notification>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_notification_notification_module_ts.js.map