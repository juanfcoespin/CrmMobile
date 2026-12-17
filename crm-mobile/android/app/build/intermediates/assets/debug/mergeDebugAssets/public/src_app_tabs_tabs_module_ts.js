"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_tabs_tabs_module_ts"],{

/***/ 80530:
/*!*********************************************!*\
  !*** ./src/app/tabs/tabs-routing.module.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TabsPageRoutingModule": () => (/* binding */ TabsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _tabs_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tabs.page */ 7942);




const routes = [
    {
        path: 'tabs',
        component: _tabs_page__WEBPACK_IMPORTED_MODULE_0__.TabsPage,
        children: [
            {
                path: 'home',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_home_home_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/home/home.module */ 57994)).then(m => m.HomePageModule)
            },
            {
                path: 'client',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_client_client_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/client/client.module */ 54373)).then(m => m.ClientPageModule)
            },
            {
                path: 'carteraTotal',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_reports_cartera-total_cartera-total_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/reports/cartera-total/cartera-total.module */ 39158)).then(m => m.CarteraTotalPageModule)
            },
            {
                path: 'cartera',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_ventas_cartera_cartera_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/ventas/cartera/cartera.module */ 82584)).then(m => m.CarteraPageModule)
            },
            {
                path: 'pago',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("default-node_modules_capacitor_core_dist_index_js"), __webpack_require__.e("src_app_pages_ventas_pago_pago_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/ventas/pago/pago.module */ 96578)).then(m => m.PagoPageModule)
            },
            {
                path: 'printPago',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("src_app_pages_ventas_pago_print-recibo_print-recibo_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/ventas/pago/print-recibo/print-recibo.module */ 80093)).then(m => m.PrintReciboPageModule)
            },
            {
                path: 'order',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_ventas_order_order_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/ventas/order/order.module */ 99755)).then(m => m.OrderPageModule)
            },
            {
                path: 'order_report',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_reports_order-report_order-report_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/reports/order-report/order-report.module */ 52277)).then(m => m.OrderReportPageModule)
            },
            {
                path: 'notification',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_notification_notification_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/notification/notification.module */ 89770)).then(m => m.NotificationPageModule)
            },
            {
                path: 'config',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_capacitor_core_dist_index_js"), __webpack_require__.e("src_app_pages_config_config_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/config/config.module */ 87564)).then(m => m.ConfigPageModule)
            },
            {
                path: 'product',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_ventas_product_product_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/ventas/product/product.module */ 77344)).then(m => m.ProductPageModule)
            },
            {
                path: 'reacciones',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_components_date_date_component_ts-src_app_components_search-combo_search-comb-46d2b9"), __webpack_require__.e("src_app_pages_reacciones_reacciones_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/reacciones/reacciones.module */ 42436)).then(m => m.ReaccionesPageModule)
            },
            {
                path: 'emCompra',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra-routing.module */ 50103)).then(m => m.EntradaMercanciaCompraPageRoutingModule)
            },
            {
                path: 'emFRCompra',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra-routing.module */ 34920)).then(m => m.EMFacturaReservaCompraPageRoutingModule)
            },
            {
                path: 'registroEm',
                loadChildren: () => __webpack_require__.e(/*! import() */ "default-src_app_pages_bodega_EntradaMercancia_registro-em_registro-em-routing_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/EntradaMercancia/registro-em/registro-em-routing.module */ 30077)).then(m => m.RegistroEMPageRoutingModule)
            },
            {
                path: 'printQrEm',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_html-to-image_es_index_js"), __webpack_require__.e("default-src_app_pages_bodega_print-qr-em_print-qr-em_page_ts"), __webpack_require__.e("common")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/print-qr-em/print-qr-em-routing.module */ 16071)).then(m => m.PrintQrEMPageRoutingModule)
            },
            {
                path: 'listadoEmPorProveedor',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/ImprimirQR_EM/listado-em/listado-em-routing.module */ 59774)).then(m => m.ListadoEMPageRoutingModule)
            },
            {
                path: 'listadoEmPorArticulo',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo-routing.module */ 86965)).then(m => m.ListadoEmPorArticuloPageRoutingModule)
            },
            {
                path: 'tipoEm',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em-routing.module */ 20322)).then(m => m.EscogerTipoEMPageRoutingModule)
            },
            {
                path: 'tipoEmImp',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/ImprimirQR_EM/tipo-em/tipo-em-routing.module */ 98820)).then(m => m.TipoEMPageRoutingModule)
            },
            {
                path: 'moverArticulos',
                loadChildren: () => __webpack_require__.e(/*! import() */ "default-src_app_pages_bodega_mover-articulo_mover-articulo-routing_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/mover-articulo/mover-articulo-routing.module */ 61984)).then(m => m.MoverArticuloPageRoutingModule)
            },
            {
                path: 'tipoPicking',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_bodega_picking-produccion_escoger-tipo-picking_escoger-tipo-picking_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/picking-produccion/escoger-tipo-picking/escoger-tipo-picking.module */ 2378)).then(m => m.EscogerTipoPickingPageModule)
            },
            {
                path: 'pickingProduccion',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/picking-produccion/picking-produccion-routing.module */ 19702)).then(m => m.PickingProduccionPageRoutingModule)
            },
            {
                path: 'pickingCampania',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_bodega_picking-produccion_picking-campania_picking-campania_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/picking-produccion/picking-campania/picking-campania.module */ 24476)).then(m => m.PickingCampaniaPageModule)
            },
            {
                path: 'sacarDePesaje',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje-routing.module */ 38120)).then(m => m.MoverArticuloDePesajePageRoutingModule)
            },
            {
                path: 'procesarPickingProduccion',
                loadChildren: () => __webpack_require__.e(/*! import() */ "default-src_app_pages_bodega_picking-produccion_procesar-picking-produccion_procesar-picking--8250f1").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/picking-produccion/procesar-picking-produccion/procesar-picking-produccion-routing.module */ 58891))
                    .then(m => m.ProcesarPickingProduccionPageRoutingModule)
            },
            {
                path: 'procesarPickingCampania',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_bodega_picking-produccion_procesar-picking-campania_procesar-picking-campania_m-6fc24c")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/bodega/picking-produccion/procesar-picking-campania/procesar-picking-campania.module */ 61180))
                    .then(m => m.ProcesarPickingCampaniaPageModule)
            },
            {
                path: 'registrarVisita',
                loadChildren: () => __webpack_require__.e(/*! import() */ "default-src_app_pages_vmf_visita_visita-routing_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/visita/visita-routing.module */ 10354))
                    .then(m => m.VisitaPageRoutingModule)
            },
            {
                path: 'registrarVisitaDetalle',
                loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_capacitor_core_dist_index_js"), __webpack_require__.e("default-src_app_pages_vmf_visita_registro-vm_registro-vm-routing_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/visita/registro-vm/registro-vm-routing.module */ 31709))
                    .then(m => m.RegistroVMPageRoutingModule)
            },
            {
                path: 'analisisPreVisita',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/visita/analisis-pre-visita/analisis-pre-visita-routing.module */ 33536))
                    .then(m => m.AnalisisPreVisitaPageRoutingModule)
            },
            {
                path: 'pedido',
                loadChildren: () => __webpack_require__.e(/*! import() */ "default-src_app_pages_vmf_pedido_pedido-routing_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/pedido/pedido-routing.module */ 25869))
                    .then(m => m.PedidoPageRoutingModule)
            },
            {
                path: 'registroFactura',
                loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_vmf_pedido_registro-factura_registro-factura_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/pedido/registro-factura/registro-factura.module */ 18596))
                    .then(m => m.RegistroFacturaPageModule)
            },
            {
                path: 'vmfReportes',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/vmf-reportes/vmf-reportes-routing.module */ 55897))
                    .then(m => m.VmfReportesPageRoutingModule)
            },
            {
                path: 'rptProductos',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/vmf-reportes/rpt-productos/rpt-productos-routing.module */ 67816))
                    .then(m => m.RptProductosPageRoutingModule)
            },
            {
                path: 'rptVisitas',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/vmf-reportes/rpt-visitas/rpt-visitas-routing.module */ 40215))
                    .then(m => m.RptVisitasPageRoutingModule)
            },
            {
                path: 'rptPedidos',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/vmf-reportes/rpt-pedidos/rpt-pedidos-routing.module */ 29831))
                    .then(m => m.RptPedidosPageRoutingModule)
            },
            {
                path: 'ficheros',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/vmf/ficheros/ficheros-routing.module */ 64650))
                    .then(m => m.FicherosPageRoutingModule)
            },
            {
                path: 'rptPagosEfectivo',
                loadChildren: () => __webpack_require__.e(/*! import() */ "common").then(__webpack_require__.bind(__webpack_require__, /*! ../pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo-routing.module */ 60945))
                    .then(m => m.RptPagosEfectivoPageRoutingModule)
            },
            {
                path: '',
                redirectTo: '/tabs/home',
                pathMatch: 'full'
            }
        ]
    },
];
let TabsPageRoutingModule = class TabsPageRoutingModule {
};
TabsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule]
    })
], TabsPageRoutingModule);



/***/ }),

/***/ 15564:
/*!*************************************!*\
  !*** ./src/app/tabs/tabs.module.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TabsPageModule": () => (/* binding */ TabsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _tabs_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tabs-routing.module */ 80530);
/* harmony import */ var _tabs_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tabs.page */ 7942);







let TabsPageModule = class TabsPageModule {
};
TabsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule,
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _tabs_routing_module__WEBPACK_IMPORTED_MODULE_0__.TabsPageRoutingModule
        ],
        declarations: [_tabs_page__WEBPACK_IMPORTED_MODULE_1__.TabsPage]
    })
], TabsPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_tabs_tabs_module_ts.js.map