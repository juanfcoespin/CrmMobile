import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject, Subscription } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { StringUtils } from '../utils/stringUtils';
import { ConfigUtils } from '../utils/configUtils';
import { VendorServices } from './vendorServices';

@Injectable()
export class CatalogServices{
    catalogs: any[]=[
        {name: "Cartera", catalogName: 'cartera', busy: false, data:null, date: null, requireVendor:true},
        {name: "Clientes", catalogName: 'clients', busy: false, data:null, date: null, requireVendor:true},
        {name: "Productos", catalogName: 'products', busy: false, data:null, date: null, requireVendor:false},
        {name: "Bancos", catalogName: 'banks', busy: false, data:null, date: null, requireVendor:false},
        {name: "Pedidos", catalogName: 'syncOrders', busy: false, data:null, date: null, requireVendor:true},
        {name: "Reacciones", catalogName: 'catalogReacciones', busy: false, data:null, date: null, requireVendor:false}
      ];
    online: boolean=false;
    //syncOrders
    private catalogsToProcess: any[]=[];
    private syncCatalogOnConected: boolean=false;
    private show: Subject<string>=new Subject<string>();
    private syncMessage: Subject<string>=new Subject<string>();
    private errorToSyncCatalog: Subject<any>=new Subject<any>();
    private catalogsRemoved: Subject<any>=new Subject<any>();
    private sincronizandoCatalogos: Subject<any>=new Subject<any>();
    private cacheCatalogUpdated: Subject<string>=new Subject<string>();
    private catalogLoaded: Subject<string>=new Subject<string>();
    constructor(
            private http: HttpClient, 
            networkService: NetworkServices,
            private storageService: StorageServices, 
            private vendorService: VendorServices
        ){
            networkService.onNetworkChange().subscribe(online=>{
                this.online=online;
                /*
                    chequea si hay catalogos pendientes de sincronizar
                */
                if(online && this.syncCatalogOnConected && this.catalogsToProcess.length>0)
                    this.syncCatalog(this.catalogsToProcess[0],false,true);
            });
    }
    onSincronizandoCatalogos():Observable<string>{
        return this.sincronizandoCatalogos.asObservable();
    }
    onCatalogLoaded():Observable<string>{
        return this.catalogLoaded.asObservable();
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
    onShow():Observable<string>{
        return this.show.asObservable();
    }
    onSyncMessage():Observable<string>{
        return this.syncMessage.asObservable();
    }
    //se cargan todos los catálogos al iniciarse el sistema
    prepareCacheCatalogs(catalogName=null){
        this.catalogsToProcess=[];
        /*
            solo carga el catalogo mandado como parámetro
            caso contrario todos
        */
        if(catalogName) 
            this.catalogsToProcess.push(catalogName);
        else{
            this.catalogs.forEach(c=>{
                this.catalogsToProcess.push(c.catalogName);
            });
        }
        /*
         solo se envia el primer catálogo ya que la función
         se llama a si misma para cargar el resto
         si no esta en cache lo trae del servidor
        */
        this.setCacheCatalog(this.catalogsToProcess[0]);
        this.evaluateIfNeedSyncCatalogs(catalogName);
    }
   
    prepareSyncCatalogs(catalogName=null){
        console.log("empezando sincronizacion");
        this.catalogsToProcess=[];
        if(catalogName){
            this.catalogsToProcess.push(catalogName);
        }else{
            this.catalogs.forEach(c=>{
                this.catalogsToProcess.push(c.catalogName);
            });
        }
        this.syncCatalog(this.catalogsToProcess[0],false,true);
    }
    syncCatalog(catalogName, showPopupMessageWhenSynchroniced:boolean=true, syncAll:boolean=false){
        if(!this.online){
          this.show.next("Debe estar conectado a internet para sincronizar el catálogo");
          this.syncCatalogOnConected=true;
          return;
        }
        this.setBusy(catalogName, true);
        let cacheCatalog=this.catalogs.filter(c=>c.catalogName==catalogName).shift();
        this.syncMessage.next('Sincronizando '+cacheCatalog.name+'...');
        let url=ConfigUtils.getUrlFromEndPointName(catalogName);
        if(cacheCatalog.requireVendor)
            url+='/'+this.vendorService.currentVendor.IdVendor;
        console.log(url);
        let call=this.http.get<any>(url).subscribe(catalog=>{
          //console.log(catalogName);
          //console.log(catalog);
          call.unsubscribe();
          let call2=this.storageService.onObjSetted().subscribe(()=>{
            call2.unsubscribe();
            //if(showPopupMessageWhenSynchroniced)
            //    this.show.next('Catalogo sincronizado');
            this.syncMessage.next('');
            this.setBusy(catalogName, false);
            this.removeCatalogToProcess(catalogName);
            if(syncAll){
                if(this.catalogsToProcess.length>0)
                    this.syncCatalog(this.catalogsToProcess[0],false,true);
                else{
                    //todos los catálogos sincronizados desde la bdd
                    this.catalogLoaded.next();
                }
                    
            }
          });
          let cacheItem={
            data: catalog,
            date: StringUtils.getCurrentDate()
          };
          this.updateCacheCatalog(catalogName, cacheItem);
          this.storageService.setObject(catalogName, cacheItem);
          console.log(catalogName);
          console.log(cacheItem);
        },error=>{
          this.show.next('Error de comunicacion, intente mas tarde!!');
          this.setBusy(catalogName, false);
          this.errorToSyncCatalog.next();
        });
    }
    // guarda el catalogo en el almacenamiento local del dispositivo
    setLocalCatalog(catalogName, catalog){
        let call=this.storageService.onObjSetted().subscribe(()=>{
            call.unsubscribe();
            this.removeCatalogToProcess(catalogName);
        });
        let cacheItem={
            data: catalog,
            date: StringUtils.getCurrentDate()
        };
        this.updateCacheCatalog(catalogName, cacheItem);
        this.storageService.setObject(catalogName, cacheItem);
    }
    //esta función se llama a si misma para cargar todos los catalogos
    //en cache
    setCacheCatalog(catalogName){
        let call=this.storageService.onValueArrived().subscribe(catalog=>{
            call.unsubscribe();
            if(catalog){
                //se carga el catalogo
                this.catalogs.forEach(c=>{
                    if(c.catalogName==catalogName){
                        c.date=catalog.date;
                        c.data=catalog.data;
                    }
                });
                this.removeCatalogToProcess(catalogName);
                if(this.catalogsToProcess && this.catalogsToProcess.length>0){
                    this.setCacheCatalog(this.catalogsToProcess[0]);
                }
            }
        });
        //console.log(catalogName+' from cache');
        this.storageService.prepareGetObject(catalogName);
    }
    evaluateIfNeedSyncCatalogs(catalogName=null){
        /*
         si se pasa como parametro catalog name solo valida ese catalogo
        */
        let need=true;
        if(catalogName){
           console.log(catalogName);
           console.log(this.catalogs);
           //const catalog=this.getCatalogByName(catalogName);
           let catalog=this.catalogs.find(c=>c.catalogName==catalogName);
           console.log(catalog);
           if(catalog){
            need=false;
           }
        }else{
            this.catalogs.forEach(c=>{
                if(c.data){//if almost one catalog has data not need to sync all
                    need=false;
                }
            });
        }
        console.log(need);
        if(need){
            this.sincronizandoCatalogos.next();
            this.prepareSyncCatalogs(catalogName);
        }else{
            //catalogo cargado por caché
            console.log("loaded");
            this.catalogLoaded.next();
        }
    }
    removeCatalogToProcess(catalogName){
        let index=this.catalogsToProcess.indexOf(catalogName,0);
        if(index>-1){
            this.catalogsToProcess.splice(index,1);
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
    setBusy(catalogName, busy){
        this.catalogs.forEach(c=>{
            if(catalogName==c.catalogName)
            c.busy=busy;
        });
    }
    getCatalogByName(catalogName){
        var catalog=this.catalogs.find(c=>c.catalogName==catalogName);
        console.log(catalog);
        if(catalog)
            return catalog.data;
        return null;
        //return this.getCatalogObjByName(catalogName).data;
    }
    getCatalogObjByName(catalogName){
        for(let catalog of this.catalogs){
            if(catalog.catalogName==catalogName)
                return catalog;
        }
    }
    clearCacheCatalogs(){
        this.catalogsToProcess=[];
        this.catalogs.forEach(c=>{
            c.data=null;
            c.date=null;
            this.catalogsToProcess.push(c.catalogName);
        });
        this.clearCacheCatalog(this.catalogsToProcess[0]);

    }
    private clearCacheCatalog(catalogName){
        let call=this.storageService.onObjRemoved().subscribe(()=>{
            call.unsubscribe();
            this.removeCatalogToProcess(catalogName);
            console.log('catalog '+catalogName+' removed');
            if(this.catalogsToProcess && this.catalogsToProcess.length>0)
                this.clearCacheCatalog(this.catalogsToProcess[0]);
            else{
                this.catalogsToProcess=[];
                this.catalogsRemoved.next();
            }
        });
        this.storageService.removeObject(catalogName);
    }
}