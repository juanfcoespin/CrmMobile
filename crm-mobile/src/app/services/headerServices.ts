import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { BodegaServices } from './bodegaServices';
import { RepresentanteServices } from './representanteServices';

@Injectable()
export class HeaderServices{
    private pageChange: Subject<string>=new Subject<string>();
    public viewBackButtonChange: Subject<boolean>=new Subject<boolean>();
    
    constructor(){}
    
    getPageTitle(pageUrl){
      let title="ReportApp";
      let subTitle='';
      const tituloFV='Farmacovigilancia';
      const subtituloFV='FOR-ARH-007 Recepción de eventos adversos y reacciones adversas de medicamentos'
      //console.log(pageUrl);
      switch(pageUrl){
        case '/tabs':
            title="Home";
            break;  
        case '/tabs/home':
            title="Home";
            break;
        case '/tabs/cartera':
          title="Cartera";
          break;
        case '/tabs/pago':
          title="Registrar Pago";
          break;
        case '/tabs/order':
          title="Pedido";
          break;
        case '/tabs/order_report':
          title="Pedidos Sincronizados";
          break;
        case '/tabs/notification':
          title="Notificaciones";
          break;
        case '/tabs/client':
          title="Menú Cliente";
          break;
        case '/tabs/config':
          title="Configuraciones";
          break;
        case '/tabs/reacciones':
          title=tituloFV;
          subTitle=subtituloFV;
          break;
        case '/reacciones':
          title=tituloFV;
          subTitle=subtituloFV;
          break;
        case '/tabs/emCompra':
          title="Entrada de Mercancía";
          subTitle="Por Compra";
          break;
        case '/tabs/registroEm':
          title="Registrar Mercancía";
          if(BodegaServices.currentSolicitudEM && BodegaServices.currentSolicitudEM.tipo)
            subTitle="Por "+BodegaServices.currentSolicitudEM.tipo;
          break;
        case '/tabs/emFRCompra':
          title="Registrar Mercancía";
          subTitle="Por Factura de reserva de Compra";
          break;
        case '/tabs/tipoEmImp':
          title="Imprimir QR Entrada de Mercancia";
          break;
        case '/tabs/listadoEmPorProveedor':
          title="Imprimir Etiqueta";
          subTitle="Entradas de Mercancía con stock por Proveedor";
          break;
        case '/tabs/listadoEmPorArticulo':
          title="Imprimir Etiqueta";
          subTitle="Entradas de Mercancía con stock por Artículo";
          break;
        case '/tabs/moverArticulos':
          title="Mover Articulos";
          subTitle="Dentro de la bodega";
          break;
        case '/tabs/tipoPicking':
          title="Picking Producción";
          subTitle="Seleccione el tipo de picking";
          break;
        case '/tabs/pickingProduccion':
          title="Picking Producción";
          subTitle="Por Orden de Fabricación";
          break;
        case '/tabs/pickingCampania':
          title="Picking Producción";
          subTitle="Por Campaña";
          break;
        case '/tabs/sacarDePesaje':
          title="Sacar MP de Pesaje";
          subTitle="Materia Prima Fraccionable";
          break;
        case '/tabs/procesarPickingProduccion':
          title="Procesar Picking";
          subTitle="Producción";
          break;
        case '/tabs/procesarPickingCampania':
          title="Procesar Picking";
          subTitle="Campaña";
          break;
        case '/tabs/registrarVisita':
          title="Visitas";
          subTitle="Médicos y Farmacias";
          break;
        case '/tabs/analisisPreVisita':
          title="Análisis Pre-Visita";
          subTitle="Médicos y Farmacias";
          break;
        case '/tabs/registrarVisitaDetalle':
          title="Registro Visita";
          break;
        case '/tabs/pedido':
          title="Pedido";
          subTitle="Farmacia";
          break;
        case '/tabs/registroFactura':
          title="Registro de Facturas";
          subTitle="en Pedidos";
          break;
        case '/tabs/ficheros':
          title="Ficheros";
          subTitle="Médicos y Farmacias";
          break;
          
        case '/tabs/vmfReportes':
          title="Reportes";
          subTitle="Kpis y Consultas";
          break;
        case '/tabs/rptProductos':
          title="Reporte de Productos";
          break;
        case '/tabs/rptVisitas':
          title="Reporte de Visitas";
          break;
        case '/tabs/rptPedidos':
          title="Reporte de Pedidos";
          break;
        }
        
        this.pageChange.next(pageUrl);
        let ms= {titulo: title, subtitulo: subTitle};
        return ms;
    }
    onPageChanged():Observable<any>{
      return this.pageChange.asObservable();
    }
    onViewBackButtonChange():Observable<any>{
      return this.viewBackButtonChange.asObservable();
    }
    setViewBackButtonChange(ver){
      console.log(ver);
      this.viewBackButtonChange.next(ver);
    }
}
