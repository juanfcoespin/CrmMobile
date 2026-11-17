import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../basePage';
import { AlertController, Platform } from '@ionic/angular';
import { UserServices } from 'src/app/services/userServices';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { ConfigServices } from 'src/app/services/configServices';
import { StorageServices } from 'src/app/services/storageService';
import { NotificationServices } from 'src/app/services/notificationServices';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

@Component({
  selector: 'app-config',
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
})
export class ConfigPage extends BasePage implements OnInit {
  esPerfilBodega:boolean;
  esPerfilVentas:boolean;
  configEtiqueta:any={};
  catalogMessage: string='Preparando Sincronización de catálogos';
  busy:boolean=false;
  exportando:boolean=false;

  constructor(
    public ac:AlertController, 
    public catalogService: CatalogServices, 
    private userService:UserServices, 
    private configService:ConfigServices,
    private storageService:StorageServices,
    private notificationService:NotificationServices,
    private platform:Platform
  ) { 
    super(ac);
    this.setCatalogServiceSubscriptions();
    if(this.userService.currentUser &&  this.userService.currentUser.ModulosAcceso){
      this.esPerfilBodega=this.userService.currentUser.ModulosAcceso.Bodega;
      this.esPerfilVentas=this.userService.currentUser.ModulosAcceso.Ventas;
    }
    if(ConfigServices.localConfig && ConfigServices.localConfig.etiqueta){
      this.configEtiqueta=ConfigServices.localConfig.etiqueta;
      console.log(this.configEtiqueta);
    }
  }

  ngOnInit() {
  }
  guardarConfigBodega(){
    this.configService.setEtiquetaConf(ConfigServices.localConfig, this.configEtiqueta.ancho, this.configEtiqueta.alto, this.configEtiqueta.left, this.configEtiqueta.top);
    this.show("Se ha guardado la configuración Correctamente!!");
  }
  sincronizarTodos(){
    this.catalogService.sincronizarTodos();
    //this.catalogService.sincronizarTodos(['infoVisitador','visitasPendientes']);
  }
  setCatalogServiceSubscriptions(){
    this.catalogService.onSyncMessage().subscribe(msg=>{
      this.catalogMessage=msg;
    });
    let call2=this.catalogService.onErrorToSyncCatalog().subscribe(err=>{
      call2.unsubscribe();
      console.log(err);
      this.show(err);
      this.busy=false;
    });
    let call3=this.catalogService.onSincronizandoCatalogos().subscribe(()=>{
      //para que muestre al usuario que se están 
      //sincronizando los catálogos
      call3.unsubscribe();
      this.busy=true;
    });
    this.catalogService.onCatalogLoaded().subscribe(()=>{
      this.busy=false;
    });
  }

  async exportarDatos() {
    const alert = await this.ac.create({
      header: 'Confirmar Exportación',
      message: 'Por favor revise que los datos a exportar sean correctos, ya que ingresarán al sistema tal cual se encuentran.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Exportar',
          handler: () => {
            this.procesarExportarDatos();
          }
        }
      ]
    });
    await alert.present();
  }

  async procesarExportarDatos() {
    this.exportando = true;
    try {
      // 1. Obtener de caché exclusivamente los datos de la pestaña notificaciones
      const pendingData = await this.storageService.getPendingCacheData();

      // Complementar con datos en memoria de notificationService si existieran
      const orders = (pendingData.orders && pendingData.orders.length > 0) 
        ? pendingData.orders 
        : (this.notificationService.orders || []);

      const pagos = (pendingData.pagos && pendingData.pagos.length > 0) 
        ? pendingData.pagos 
        : (this.notificationService.pagos || []);

      const pedidos = (pendingData.pedidos && pendingData.pedidos.length > 0) 
        ? pendingData.pedidos 
        : (this.notificationService.pedidos || []);

      const visitas = (pendingData.visitas && pendingData.visitas.length > 0) 
        ? pendingData.visitas 
        : (this.notificationService.visitas || []);

      const reacciones = (pendingData.reacciones && pendingData.reacciones.length > 0) 
        ? pendingData.reacciones 
        : (this.notificationService.reacciones || []);

      const exportData: any = {
        orders: orders,
        pagos: pagos,
        pedidos: pedidos
      };

      if (visitas.length > 0) {
        exportData.visitas = visitas;
      }
      if (reacciones.length > 0) {
        exportData.reacciones = reacciones;
      }

      const countOrders = orders.length;
      const countPagos = pagos.length;
      const countPedidos = pedidos.length;
      const countVisitas = visitas.length;
      const countReacciones = reacciones.length;
      const totalRegistros = countOrders + countPagos + countPedidos + countVisitas + countReacciones;

      if (totalRegistros === 0) {
        this.show('No hay pedidos ni cobros pendientes de sincronizar en la caché para exportar.', 'Caché Vacía');
        this.exportando = false;
        return;
      }

      // 2. Generar JSON con formato estructurado
      const jsonContent = JSON.stringify(exportData, null, 2);
      const fecha = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      const timeStamp = `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}_${pad(fecha.getHours())}-${pad(fecha.getMinutes())}-${pad(fecha.getSeconds())}`;
      const fileName = `crm_pendientes_sincronizar_${timeStamp}.json`;

      const blob = new Blob([jsonContent], { type: 'application/json' });
      const isNative = this.platform.is('capacitor') || this.platform.is('cordova') || this.platform.is('hybrid');

      let guardadoEnMovil = false;
      let rutaGuardado = '';

      if (isNative) {
        try {
          const status = await Filesystem.checkPermissions();
          if (status?.publicStorage !== 'granted') {
            await Filesystem.requestPermissions();
          }
        } catch (permErr) {
          console.warn('Verificación de permisos:', permErr);
        }

        try {
          // 1. Intentar guardar en la carpeta pública "Download" del teléfono
          try {
            await Filesystem.writeFile({
              path: `Download/${fileName}`,
              data: jsonContent,
              directory: Directory.ExternalStorage,
              encoding: Encoding.UTF8,
              recursive: true
            });
            guardadoEnMovil = true;
            rutaGuardado = 'la carpeta Descargas';
          } catch (eExt) {
            console.warn('No se pudo escribir en ExternalStorage/Download, probando en Documents:', eExt);
            // 2. Fallback a la carpeta pública "Documents"
            await Filesystem.writeFile({
              path: fileName,
              data: jsonContent,
              directory: Directory.Documents,
              encoding: Encoding.UTF8,
              recursive: true
            });
            guardadoEnMovil = true;
            rutaGuardado = 'la carpeta Documentos';
          }
        } catch (eNative) {
          console.error('Error al guardar con Filesystem nativo:', eNative);
        }
      }

      // Si estamos en navegador Web o si falló el guardado nativo, descargar por el navegador
      if (!guardadoEnMovil) {
        this.descargarArchivoWeb(blob, fileName);
      }

      let detalle = `• <b>Pedidos de Venta:</b> ${countOrders}<br/>• <b>Cobros / Pagos:</b> ${countPagos}`;
      if (countPedidos > 0) {
        detalle += `<br/>• <b>Pedidos Transfer:</b> ${countPedidos}`;
      }
      if (countVisitas > 0) {
        detalle += `<br/>• <b>Visitas:</b> ${countVisitas}`;
      }
      if (countReacciones > 0) {
        detalle += `<br/>• <b>Farmacovigilancia:</b> ${countReacciones}`;
      }

      const ubicacionMsg = guardadoEnMovil 
        ? `Guardado en <b>${rutaGuardado}</b> de tu teléfono.`
        : `Descargado en tu carpeta de <b>Descargas</b>`;

      const mensaje = `
        <b>Se han exportado:</b>
        ${detalle}<br/>
        <b>Ubicación:</b><br/>${ubicacionMsg}<br/>
        <b>Archivo:</b><br/>"${fileName}"<br/>
        <span style="color: #eb445a; font-weight: 500;">
          Enviar el archivo a Sistemas de JB para procesarlo
        </span>
      `;

      this.show(mensaje, 'Exportación Exitosa');
    } catch (error: any) {
      console.error('Error al exportar datos:', error);
      this.show('Ocurrió un error al exportar los datos: ' + (error?.message || error), 'Error');
    } finally {
      this.exportando = false;
    }
  }

  private descargarArchivoWeb(blob: Blob, fileName: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 2000);
  }

}
