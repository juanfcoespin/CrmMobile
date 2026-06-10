import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject, Subscription } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { StringUtils } from '../utils/stringUtils';
import { ConfigUtils } from '../utils/configUtils';
import { UserServices } from './userServices';
import { timer } from 'rxjs';
import { ObjectUtils } from '../utils/objectUtils';
import { GlobalUtils } from '../utils/globalUtils';

@Injectable()
export class CatalogServices{
    catalogs: any[]=[
        {name: "Cartera", catalogName: 'cartera', data:null, date: null, requireVendor:true, ver:false},
        {name: "Clientes", catalogName: 'clients', data:null, date: null, requireVendor:true, ver:false},
        {name: "Productos", catalogName: 'products', data:null, date: null, requireVendor:false, ver:false},
        {name: "Bancos", catalogName: 'banks', data:null, date: null, requireVendor:false, ver:false},
        {name: "Pedidos", catalogName: 'syncOrders', data:null, date: null, requireVendor:true, ver:false},
        {name: "Reacciones", catalogName: 'catalogReacciones', data:null, date: null, requireVendor:false, ver:false},
        {name: "Bodegas con Ubicaciones", catalogName: 'bodegasConUbicaciones', data:null, date: null, requireVendor:false, ver:false},
        {name: "Bodegas", catalogName: 'bodegas', data:null, date: null, requireVendor:false, ver:false},
        {name: "Ubicaciones", catalogName: 'ubicaciones', data:null, date: null, requireVendor:false, ver:false},
        {name: "ProveedoresEM", catalogName: 'catalogProveedoresEM', data:null, date: null, requireVendor:false, ver:false},
        {name: "Información del Visitador", catalogName: 'infoVisitador', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Médicos", catalogName: 'medicos', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Farmacias", catalogName: 'farmacias', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Espacios Contratados", catalogName: 'espaciosContratados', data:null, date: null, requireVendor:false, ver:false},
        {name: "Inventario", catalogName: 'inventario', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Pedidos por Representante", catalogName: 'pedidosPorRepresentante', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Visitas Pendientes", catalogName: 'visitasPendientes', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Distribuidores", catalogName: 'distribuidores', data:null, date: null, requireVendor:false, ver:false},
        {name: "Artículos Venta", catalogName: 'articulosVenta', data:null, date: null, requireVendor:false, ver:false},
        {name: "Artículos Competencia", catalogName: 'articulosCompetencia', data:null, date: null, requireVendor:false, ver:false},
        {name: "Material Promocional", catalogName: 'materialPromocional', data:null, date: null, requireVendor:false, ver:false},
        {name: "Visitas Ciclo Anterior", catalogName: 'visitasCicloAnterior', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:true},
        {name: "Ciclos", catalogName: 'ciclos', data:null, date: null, requireVendor:false, ver:false, requireEmailUser:false},
        {name: "Especialidades", catalogName: 'especialidades', data:null, date: null, requireVendor:false},
      ];
    online: boolean=false;
    //syncOrders
    private syncMessage: Subject<string>=new Subject<string>();
    private errorToSyncCatalog: Subject<any>=new Subject<any>();
    private catalogsRemoved: Subject<any>=new Subject<any>();
    private sincronizandoCatalogos: Subject<any>=new Subject<any>();
    private cacheCatalogUpdated: Subject<string>=new Subject<string>();
    private catalogLoaded: Subject<string>=new Subject<string>();
    //cuando desde el apartado de configuraciones se forza el sincronizado
    //de un catálogo
    private catalogSyncronized: Subject<string>=new Subject<string>();
    private sincronizandoCatalogo: boolean;
    constructor(
            private http: HttpClient, 
            networkService: NetworkServices,
            private storageService: StorageServices, 
            private userService: UserServices
        ){
            networkService.onNetworkChange().subscribe(online=>{
                this.online=online;
            });
    }
   
    onSincronizandoCatalogos():Observable<string>{
        return this.sincronizandoCatalogos.asObservable();
    }
    onCatalogLoaded():Observable<string>{
        return this.catalogLoaded.asObservable();
    }
    onCatalogSyncronized():Observable<string>{
        return this.catalogSyncronized.asObservable();
    }
    onCacheCatalogUpdated():Observable<string>{
        return this.cacheCatalogUpdated.asObservable();
    }
    onErrorToSyncCatalog():Observable<any>{
        return this.errorToSyncCatalog.asObservable();
    }
    onCatalogsRemoved():Observable<any>{
        return this.catalogsRemoved.asObservable();
    }
    onSyncMessage():Observable<string>{
        return this.syncMessage.asObservable();
    }
    //se cargan todos los catálogos al iniciarse el sistema
    prepareCacheCatalogs(catalogName=null){
        console.log(catalogName);
        let catalogsToProcess=[];
        /*
            solo carga el catalogo mandado como parámetro
            caso contrario todos
        */
        if(catalogName){
            //catalogReacciones
            if(this.catalogoHabilitadoParaUsuarioLogeado(catalogName)){
                console.log('Iniciando proceso: '+catalogName);
                catalogsToProcess.push(catalogName);
            }
                
        }else{
            this.catalogs.forEach(c=>{
                if(!c.data){//solo se carga los catalogos que no tienen data y que están permitidos por el usuario
                    c.ver=this.catalogoHabilitadoParaUsuarioLogeado(c.catalogName);
                    //console.log(c.name);
                    //console.log(habilitado);
                    if(c.ver)
                        catalogsToProcess.push(c.catalogName);
                }
            });
        }
        /*
         solo se envia el primer catálogo ya que la función
         se llama a si misma para cargar el resto
         si no esta en cache lo trae del servidor
        */
        this.setCacheCatalog(catalogsToProcess[0], catalogsToProcess);
        
    }
    async sincronizarTodos(toProcess=null){
        //this.prepareCacheCatalogs();
        if(!toProcess){ // si no paso nada como parametro manda a sincronizar  todo catálogo con datos
            const catalogosConDatos=this.catalogs.filter(c=>c.data);
            toProcess=[]
            catalogosConDatos.forEach(c=>{toProcess.push(c.catalogName)});
        }
        //borro todos los catalogos
        for(let catalogName of toProcess){
            await this.storageService.removeObject(catalogName);
        }
        this.syncCatalog(toProcess[0],toProcess);
    }
    catalogoHabilitadoParaUsuarioLogeado(catalogName){
        if(this.userService.esUsuarioPublicoFarmacoVigilancia() && catalogName=='catalogReacciones')
             return true;
        //console.log(this.userService.currentUser);   
        if(this.userService.currentUser.ModulosAcceso.Ventas){
            if(catalogName=="cartera" || catalogName=="clients" || catalogName=="products" 
            || catalogName=="banks" || catalogName=="syncOrders")
                return true;
        }
        if(this.userService.currentUser.ModulosAcceso.FarmacoVigilancia){
            if(catalogName=="catalogReacciones")
                return true;
        }
        if(this.userService.currentUser.ModulosAcceso.ControlCalidad){
            if(catalogName=="bodegasConUbicaciones" 
                || catalogName=="bodegas"    
                || catalogName=="ubicaciones"
            )
            return true;
        }
        if(this.userService.currentUser.ModulosAcceso.Bodega){
            if(catalogName=="bodegasConUbicaciones" 
                || catalogName=="bodegas"    
                || catalogName=="catalogProveedoresEM"
                || catalogName=="ubicaciones"
                || catalogName=="catalogProveedoresConPedidos")
                return true;
        }
        if(this.userService.currentUser.ModulosAcceso.VisitadoresMedicosFarmacias){
            if(catalogName=="infoVisitador"
               ||catalogName=="medicos"
               ||catalogName=="farmacias"
               ||catalogName=="inventario"
               ||catalogName=="pedidosPorRepresentante"
               ||catalogName=="distribuidores"
               ||catalogName=="articulosVenta"
               ||catalogName=="visitasPendientes"
               ||catalogName=="materialPromocional"
               ||catalogName=="visitasCicloAnterior"
               ||catalogName=="ciclos"
               ||catalogName=="espaciosContratados"
               ||catalogName=="articulosCompetencia"
               ||catalogName=="especialidades"
               )
                return true;
        }
        return false;
    }
    /*
    Esta función se llama a si misma para hasta que se procesen todos los catálogos
    de catalogsToProcess
    */
    setCacheCatalog(catalogName, catalogsToProcess){
        let call=this.storageService.onValueArrived().subscribe(catalog=>{
            call.unsubscribe();
            if(catalog){
                console.log('trae del local');
                //se carga el catalogo
                this.catalogs.forEach(c=>{
                    if(c.catalogName==catalogName){
                        c.date=catalog.date;
                        c.data=catalog.data;
                    }
                });
                this.removeCatalogToProcess(catalogName, catalogsToProcess);
                this.procesarSiguienteCatalogo(catalogsToProcess);
            }else{// trae desde el servidor
                console.log('trae del servidor');
                this.syncCatalog(catalogName, catalogsToProcess);
            }
            
        });
        this.storageService.prepareGetObject(catalogName);
    }
    procesarSiguienteCatalogo(catalogsToProcess){
        if(catalogsToProcess.length>0){
            this.setCacheCatalog(catalogsToProcess[0], catalogsToProcess);
        }else
            this.catalogLoaded.next(); // se cargaron todos los catalogos y finaliza el procesamiento    
    }
    getCatalogFromBdd(catalogName, requireVendor, requireEmailUser){
        console.log(catalogName);
        let url=ConfigUtils.getUrlFromEndPointName(catalogName);
        if(!url)
            return;
        if(requireVendor)
            url+='/'+this.userService.currentUser.IdVendor;
        if(requireEmailUser)
            url+='/'+this.userService.currentUser.correo;
        console.log(url);
        return this.http.get<any>(url);
    }
    syncOneCatalog(catalogName){
        this.syncCatalog(catalogName, [catalogName]);
    }
    async syncCatalog(catalogName,catalogsToProcess){
        /**
         * Se incorpora esta bandera porque se intenta sincronizar
         * hasta que encuentre conexión a internet o mientras
         * existan catálogos pendientes de procesar en catalogsToProcess
         * invocado desde la función: setCacheCatalog
         */
        console.log('checkPoint');
        console.log(catalogName);
        if(!catalogName)
            return;
        if(this.sincronizandoCatalogo)
            return;
        //espero hasta 1 minuto para ver si tengo conexión
        let numSeg=0;
        while(!this.online && numSeg<=60){
            numSeg++;
            console.log(numSeg);
            await GlobalUtils.sleep(1000);
        }
        if(!this.online){
          const msg="Se ha tratado tener conexión con el servidor por 1 min para traer el catálogo: "+catalogName+".Verifique su conexión a internet y vuelva a intentar";
          console.log(msg);
          this.syncMessage.next(msg);
          return;
        }
        
        this.sincronizandoCatalogo=true;
        this.sincronizandoCatalogos.next();
        let cacheCatalog=this.catalogs.filter(c=>c.catalogName==catalogName).shift();
        this.syncMessage.next('Sincronizando '+cacheCatalog.name+'...');
        
        let call=this.getCatalogFromBdd(catalogName,cacheCatalog.requireVendor, cacheCatalog.requireEmailUser).subscribe(catalog=>{
          console.log(catalog);
          call.unsubscribe();
          if(catalog && catalog.error){
            this.errorToSyncCatalog.next(catalog.error);
            console.log(catalog.error);
            return;
          }
          if(!catalog){
            const error='No se pudo traer el catálogo: '+catalogName;
            this.errorToSyncCatalog.next(error);
            console.log(error);
            return;
          }
          if(catalog){
            this.removeCatalogToProcess(catalogName, catalogsToProcess);
            if(catalog.length==1 && catalog[0].error){ //si hay un error interno
                this.sincronizandoCatalogo=false;
                this.errorToSyncCatalog.next(catalog[0].error);
            }else{
                let call2=this.storageService.onObjSetted().subscribe(()=>{
                    call2.unsubscribe();
                    this.syncMessage.next('');
                    this.catalogSyncronized.next();
                    this.sincronizandoCatalogo=false;
                });
                this.setLocalCatalog(catalogName, catalog);
            }
            this.procesarSiguienteCatalogo(catalogsToProcess);
          }
        },error=>{
          var msg=null;
          this.sincronizandoCatalogo=false;
          this.removeCatalogToProcess(catalogName, catalogsToProcess);//se quita el catalogo por error de obtención de datos
          if(error && error.message)
            msg=error.message;
          else
            msg='Error de comunicacion, intente mas tarde!!';
          console.log(msg);
          this.errorToSyncCatalog.next(msg);
        });
    }
    
    /**
     * 
     * Esta función guarda en el caché local del computador
     */
    setLocalCatalog(catalogName, catalog){
        let cacheItem={
            data: catalog,
            date: StringUtils.getCurrentDate()
        };
        this.updateCacheCatalog(catalogName, cacheItem);
        this.storageService.setObject(catalogName, cacheItem);
    }
    removeCatalogToProcess(catalogName, catalogsToProcess){
        let index=catalogsToProcess.indexOf(catalogName,0);
        if(index>-1){
            catalogsToProcess.splice(index,1);
        }
    }
    updateCacheCatalog(catalogName, catalog){
        this.catalogs.forEach(c=>{
            if(c.catalogName==catalogName){
                c.data=catalog.data;
                c.date=catalog.date;
                this.cacheCatalogUpdated.next(catalogName);
            }
        });
    }
    getCatalogByName(catalogName){
        var catalog=this.catalogs.find(c=>c.catalogName==catalogName);
        if(catalog)
            //console.log(catalog);
            return catalog.data;
        return null;
    }
    getCatalogObjByName(catalogName){
        for(let catalog of this.catalogs){
            if(catalog.catalogName==catalogName)
                return catalog;
        }
    }
    clearCacheCatalogs(){
        this.catalogs.forEach(c=>{
            this.clearCacheCatalog(c.catalogName);
            c.data=null;
            c.date=null;
        });
    }
    private clearCacheCatalog(catalogName){
        let call=this.storageService.onObjRemoved().subscribe(()=>{
            call.unsubscribe();
            this.catalogsRemoved.next(catalogName);
        });
        this.storageService.removeObject(catalogName);
    }
}