import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'client',
        loadChildren: () => import('../pages/client/client.module').then(m => m.ClientPageModule)
      },
      {
        path: 'carteraTotal',
        loadChildren: () => import('../pages/reports/cartera-total/cartera-total.module').then(m => m.CarteraTotalPageModule)
      },
      {
        path: 'cartera',
        loadChildren: () => import('../pages/ventas/cartera/cartera.module').then(m => m.CarteraPageModule)
      },
      {
        path: 'pago',
        loadChildren: () => import('../pages/ventas/pago/pago.module').then(m => m.PagoPageModule)
      },
      {
        path: 'printPago',
        loadChildren: () => import('../pages/ventas/pago/print-recibo/print-recibo.module').then(m => m.PrintReciboPageModule)
      },
      {
        path: 'order',
        loadChildren: () => import('../pages/ventas/order/order.module').then(m => m.OrderPageModule)
      },
      {
        path: 'order_report',
        loadChildren: () => import('../pages/reports/order-report/order-report.module').then(m => m.OrderReportPageModule)
      },
      {
        path: 'notification',
        loadChildren: () => import('../pages/notification/notification.module').then(m => m.NotificationPageModule)
      },
      {
        path: 'config',
        loadChildren: () => import('../pages/config/config.module').then(m => m.ConfigPageModule)
      },
      {
        path: 'product',
        loadChildren: () => import('../pages/ventas/product/product.module').then(m => m.ProductPageModule)
      },
      {
        path: 'reacciones',
        loadChildren: () => import('../pages/reacciones/reacciones.module').then(m => m.ReaccionesPageModule)
      },
      {
        path: 'emCompra',
        loadChildren: () => import('../pages/bodega/EntradaMercancia/entrada-mercancia-compra/entrada-mercancia-compra-routing.module').then(m => m.EntradaMercanciaCompraPageRoutingModule)
      },
      {
        path: 'emFRCompra',
        loadChildren: () => import('../pages/bodega/EntradaMercancia/em-factura-reserva-compra/em-factura-reserva-compra-routing.module').then(m => m.EMFacturaReservaCompraPageRoutingModule)
      },
      {
        path: 'registroEm',
        loadChildren: () => import('../pages/bodega/EntradaMercancia/registro-em/registro-em-routing.module').then(m => m.RegistroEMPageRoutingModule)
      },
      {
        path: 'printQrEm',
        loadChildren: () => import('../pages/bodega/print-qr-em/print-qr-em-routing.module').then(m => m.PrintQrEMPageRoutingModule)
      },
      {
        path: 'listadoEmPorProveedor',
        loadChildren: () => import('../pages/bodega/ImprimirQR_EM/listado-em/listado-em-routing.module').then(m => m.ListadoEMPageRoutingModule)
      },
      {
        path: 'listadoEmPorArticulo',
        loadChildren: () => import('../pages/bodega/ImprimirQR_EM/listado-em-por-articulo/listado-em-por-articulo-routing.module').then(m => m.ListadoEmPorArticuloPageRoutingModule)
      },
      {
        path: 'tipoEm',
        loadChildren: () => import('../pages/bodega/EntradaMercancia/escoger-tipo-em/escoger-tipo-em-routing.module').then(m => m.EscogerTipoEMPageRoutingModule)
      },
      {
        path: 'tipoEmImp',
        loadChildren: () => import('../pages/bodega/ImprimirQR_EM/tipo-em/tipo-em-routing.module').then(m => m.TipoEMPageRoutingModule)
      },
      {
        path: 'moverArticulos',
        loadChildren: () => import('../pages/bodega/mover-articulo/mover-articulo-routing.module').then(m => m.MoverArticuloPageRoutingModule)
      },
      {
        path: 'tipoPicking',
        loadChildren: () => import('../pages/bodega/picking-produccion/escoger-tipo-picking/escoger-tipo-picking.module').then(m => m.EscogerTipoPickingPageModule)
      },
      {
        path: 'pickingProduccion',
        loadChildren: () => import('../pages/bodega/picking-produccion/picking-produccion-routing.module').then(m => m.PickingProduccionPageRoutingModule)
      },
      {
        path: 'pickingCampania',
        loadChildren: () => import('../pages/bodega/picking-produccion/picking-campania/picking-campania.module').then(m => m.PickingCampaniaPageModule)
      },
      {
        path: 'sacarDePesaje',
        loadChildren: () => import('../pages/bodega/mover-articulo-de-pesaje/mover-articulo-de-pesaje-routing.module').then(m => m.MoverArticuloDePesajePageRoutingModule)
      },
      {
        path: 'procesarPickingProduccion',
        loadChildren: () => 
        import('../pages/bodega/picking-produccion/procesar-picking-produccion/procesar-picking-produccion-routing.module')
        .then(m => m.ProcesarPickingProduccionPageRoutingModule)
      },
      {
        path: 'procesarPickingCampania',
        loadChildren: () =>
        import('../pages/bodega/picking-produccion/procesar-picking-campania/procesar-picking-campania.module')
        .then(m => m.ProcesarPickingCampaniaPageModule)
      },
      {
        path: 'registrarVisita',
        loadChildren: () => 
        import('../pages/vmf/visita/visita-routing.module')
        .then(m => m.VisitaPageRoutingModule)
      },
      {
        path: 'registrarVisitaDetalle',
        loadChildren: () => 
        import('../pages/vmf/visita/registro-vm/registro-vm-routing.module')
        .then(m => m.RegistroVMPageRoutingModule)
      },
      {
        path: 'analisisPreVisita',
        loadChildren: () => 
        import('../pages/vmf/visita/analisis-pre-visita/analisis-pre-visita-routing.module')
        .then(m => m.AnalisisPreVisitaPageRoutingModule)
      },
      {
        path: 'pedido',
        loadChildren: () => 
        import('../pages/vmf/pedido/pedido-routing.module')
        .then(m => m.PedidoPageRoutingModule)
      },
      {
        path: 'registroFactura',
        loadChildren: () => 
        import('../pages/vmf/pedido/registro-factura/registro-factura.module')
        .then(m => m.RegistroFacturaPageModule)
      },
      {
        path: 'vmfReportes',
        loadChildren: () => 
        import('../pages/vmf/vmf-reportes/vmf-reportes-routing.module')
        .then(m => m.VmfReportesPageRoutingModule)
      },
      {
        path: 'rptProductos',
        loadChildren: () => 
        import('../pages/vmf/vmf-reportes/rpt-productos/rpt-productos-routing.module')
        .then(m => m.RptProductosPageRoutingModule)
      },
      {
        path: 'rptVisitas',
        loadChildren: () => 
        import('../pages/vmf/vmf-reportes/rpt-visitas/rpt-visitas-routing.module')
        .then(m => m.RptVisitasPageRoutingModule)
      },
      {
        path: 'rptPedidos',
        loadChildren: () => 
        import('../pages/vmf/vmf-reportes/rpt-pedidos/rpt-pedidos-routing.module')
        .then(m => m.RptPedidosPageRoutingModule)
      },
      {
        path: 'ficheros',
        loadChildren: () => 
        import('../pages/vmf/ficheros/ficheros-routing.module')
        .then(m => m.FicherosPageRoutingModule)
      },
      {
        path: 'rptPagosEfectivo',
        loadChildren: () => 
        import('../pages/ventas/reportes/rpt-pagos-efectivo/rpt-pagos-efectivo-routing.module')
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

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}
