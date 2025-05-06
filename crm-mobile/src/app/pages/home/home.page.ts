import { Component, OnInit } from '@angular/core';
import { BasePage } from '../basePage';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';
import { Router } from '@angular/router';
import { HeaderServices } from 'src/app/services/headerServices';
import { TabServices } from 'src/app/services/tabServices';
import { ReaccionServices } from 'src/app/services/reaccionServices';
import { UserServices } from 'src/app/services/userServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { PedidoServices } from 'src/app/services/pedidoServices';
import { LoginServices } from 'src/app/services/loginServices';
import { NotificationServices } from 'src/app/services/notificationServices';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage extends BasePage implements OnInit {
  menu:any[];
  menuToShow:any[];
  rows:number[]=[];
  nombreUsuario:string;
  kpisVmf:any[]=[];
  data: any[]=[];
  testItem:any;
  porVisitar:any;
  constructor(ac:AlertController, 
              private route: Router, 
              public actionSheetController: ActionSheetController,
              private reaccionService: ReaccionServices,
              private headerService: HeaderServices,
              private tabService: TabServices,
              private catalogService: CatalogServices,
              private notificationService: NotificationServices,
              public userService: UserServices) { 
    super(ac);
    this.inicializarModulos();
    if(this.userService && this.userService.currentUser)
      this.nombreUsuario=this.userService.currentUser.Nombre;
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='visitasPendientes'){
        this.porVisitar=null;
        this.porVisitar = this.catalogService.getCatalogByName('visitasPendientes'); 
      }
    });
    this.setKpis();
    this.actualizarCatalogosDespuesSincronizarCache();
  }
  ngOnInit() {
    this.porVisitar = this.catalogService.getCatalogByName('visitasPendientes'); //para cargar la info del ciclo actual
    this.setTestData();
    console.log(this.userService.currentUser);
  }
  //Funciones y algoritmos de pruebas de desarrollo de software
  test(){
    console.log('test');
    this.testItem=null;
  }
  test2(){
    console.log('test2');
    this.testItem={id:2, "name":'Item2'};
  }
  setTestData(){
    this.data.push({id:1, "name":'Alcazar'});
    this.data.push({id:2, "name":'Item2'});
    this.data.push({id:3, "name":'Almendro'});
  }
  actualizarCatalogosDespuesSincronizarCache(){
    this.notificationService.onItemCacheSavedOnBdd().subscribe(cacheName=>{
      console.log(cacheName);
      if(cacheName=='visitas'){
        this.catalogService.sincronizarTodos(['infoVisitador','visitasPendientes','inventario']);
      }
      if(cacheName=='pedidos')
        this.catalogService.sincronizarTodos(['infoVisitador','pedidosPorRepresentante']);
      });
  }
  setKpis(){
    if(LoginServices.mostrarDashboardsVmf){
      this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
        if(catalogName=='infoVisitador')
          this.setKpisVmf();
      });
      this.setKpisVmf();
    }
  }
  setKpisVmf(){
    const infoVisitador = this.catalogService.getCatalogByName('infoVisitador');
    if(infoVisitador && infoVisitador.kpis){
      this.kpisVmf=infoVisitador.kpis;
    }
  }
  inicializarModulos(){
    let verVentas=false;
    let verBodega=false;
    let verFarmacoVigilancia=false;
    let verControlCalidad=false;
    let verVisitadores=false;
    
    UserServices.logMe.appName='Jb - Mobile';
    
    if(this.userService.esUsuarioPublicoFarmacoVigilancia()){
      verFarmacoVigilancia=true;
    }else{
      verVentas=this.userService.currentUser.ModulosAcceso.Ventas;
      verFarmacoVigilancia=this.userService.currentUser.ModulosAcceso.FarmacoVigilancia;
      verBodega=this.userService.currentUser.ModulosAcceso.Bodega;
      verControlCalidad=this.userService.currentUser.ModulosAcceso.ControlCalidad;
      verVisitadores=this.userService.currentUser.ModulosAcceso.VisitadoresMedicosFarmacias;
      
    }
    this.setModuloAutorizado(verVentas, verFarmacoVigilancia, verBodega, verVisitadores);
    this.menu=[
      {name: 'Cliente', description: 'Menu de clientes', icon:'person-circle-outline', visible: verVentas},
      {name: 'Cartera Total',  description: 'Revisión general de cartera', icon:'search', visible: verVentas},
      {name: 'Productos', description: 'Información general y catálogo de productos', icon:'albums-outline', visible: verVentas},
      {name: 'Pedidos Enviados', description: 'Pedidos Enviados a planta central', icon:'cloud-upload-outline', visible: verVentas},
      {name: 'Notificación Reacciones', description: 'Notificación de reacciones en los clientes de algún medicamento', icon:'megaphone-outline', visible: verFarmacoVigilancia},
      {name: 'Entrada Mercancias', description: 'Registro de entradas de mercancías basadas en órdenes y facturas de reserva de compra', icon:'enter-outline', visible: verBodega},
      {name: 'Imprimir QR Artículo', description: 'Impresión de QR asociados a articulos ', icon:'qr-code-outline', visible: verBodega},
      {name: 'Mover Articulos', description: 'Mover Artículos dentro de la bodega o hacer muestreos de control de calidad', icon:'move-outline', visible: verBodega || verControlCalidad},
      {name: 'Picking Producción', description: 'Picking de Materia Prima y material de empaque para producción', icon:'cart', visible: verBodega},
      {name: 'Sacar Lotes de Pesaje', description: 'Se retornan las materias primas de pesaje a bodega de MP', icon:'log-out', visible: verBodega},
      {name: 'Visitas', description: 'Registro de visita a médicos o farmacias', src:'../../../assets/img/vmf/visitas.svg', visible: verVisitadores},
      {name: 'Pedidos', description: 'Solicitud de pedidos', src:'../../../assets/img/vmf/pedidos.svg', visible: verVisitadores},
      {name: 'Ficheros', description: 'Información de médicos y farmacias', src:'../../../assets/img/vmf/fichero.svg', visible: verVisitadores},
      {name: 'Reporteria', description: 'Kpis y reporteria VMF', src:'../../../assets/img/vmf/reporteria.svg', visible: verVisitadores},
      {name: 'Reportes VET', description: 'Reporteria Veterinaria', icon: 'podium', visible: verVentas},
    ]
    this.menuToShow=this.menu.filter(p=>p.visible);
    const menuRows = parseInt((this.menuToShow.length/2).toFixed(0));
    for(let i=0; i<menuRows; i++){
      this.rows.push(i);
    }
  }
  setModuloAutorizado(verVentas, verFarmacoVigilancia, verBodega, verVisitadores){
    var modulo='';
    if(verVentas && !verFarmacoVigilancia && !verBodega){
      modulo='Toma de Pedidos Ventas';
    }
    if(!verVentas && verFarmacoVigilancia && !verBodega){
      modulo='Fármaco Vigilancia';
    }
    if(!verVentas && !verFarmacoVigilancia && verBodega){
      modulo='QR Bodega';
    }
    if(verVisitadores){
      modulo='Visita Medicos y Farmacias';
    }
    this.userService.setModuloAutorizado(modulo);
  }
  async goToPage(menuItemName){
    let path='';
    switch(menuItemName){
      case 'Cliente':
        this.tabService.marcAsTouched('Cliente');
        path='tabs/client';
        break;
      case 'Cartera Total':
        path='tabs/carteraTotal';
        break;
      case 'Productos':
        path='tabs/product';
        break;
      case 'Pedidos Enviados':
        path='tabs/order_report';
        break;
      case 'Notificación Reacciones':
        this.reaccionService.clearReaccion();
        path='tabs/reacciones';
        break;
      case 'Entrada Mercancias':
        path='tabs/tipoEm';
        break;
      case 'Imprimir QR Artículo':
        path='tabs/tipoEmImp';
        break;
      case 'Mover Articulos':
        path='tabs/moverArticulos';
        break;
      case 'Picking Producción':
          path='tabs/pickingProduccion';
          break;
      case 'Sacar Lotes de Pesaje':
        path='tabs/sacarDePesaje';
        break;
      case 'Visitas':
        path='tabs/registrarVisita';
        break;
      case 'Pedidos':
        path='';
        await this.showMenuPedidos();
        break;
      case 'Reporteria':
        path='tabs/vmfReportes';
        break;
      case 'Reportes VET':
        await this.showMenuReportesVet();
        break;
        
        case 'Ficheros':
        path='tabs/ficheros';
        break;
          

        
    }
    if(path!='')
      this.route.navigateByUrl(path);
  }
  async showMenuPedidos(){
    let menus=[{
      text: 'Registrar Pedido',
      handler: () => {
        PedidoServices.nuevoPedido=true;
        this.route.navigateByUrl('tabs/pedido');
      }
    },
    {
      text: 'Registrar Facturas de pedido',
      handler: () => {
        this.route.navigateByUrl('tabs/registroFactura');
      }
    }];
    
    let actionSheet = await this.actionSheetController.create({
      header: 'Menu  Visita',
      cssClass: 'my-custom-class',
      buttons: menus,
    });
    await actionSheet.present();
  }
  async showMenuReportesVet(){
    let menus=[{
      text: 'Reporte pagos en efectivo del último mes',
      handler: () => {
        this.route.navigateByUrl('tabs/rptPagosEfectivo');
      }
    },
    ];
    
    let actionSheet = await this.actionSheetController.create({
      header: 'Menu  Visita',
      cssClass: 'my-custom-class',
      buttons: menus,
    });
    await actionSheet.present();
  }
}
