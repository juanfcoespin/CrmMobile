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
        {name: "Cartera", catalogName: 'cartera', busy: false, data:null, date: '(Nunca sincronizado)', requireVendor:true},
        {name: "Clientes", catalogName: 'clients', busy: false, data:null, date: '(Nunca sincronizado)', requireVendor:true},
        {name: "Productos", catalogName: 'products', busy: false, data:null, date: '(Nunca sincronizado)', requireVendor:false}
      ];
    online: boolean=false;
    private catalogsToProcess: any[]=[];
    private show: Subject<string>=new Subject<string>();
    private syncMessage: Subject<string>=new Subject<string>();
    private syncAllCompleate: Subject<any>=new Subject<any>();
    private needSyncAllCatalogs: Subject<any>=new Subject<any>();
    private catalogsRemoved: Subject<any>=new Subject<any>();
    private syncCatalogInProcess:boolean=false;
    constructor(
            private http: HttpClient, 
            networkService: NetworkServices,
            private storageService: StorageServices, 
            private vendorService: VendorServices
        ){
            networkService.onNetworkChange().subscribe(online=>this.online=online);
    }
    onCatalogsRemoved():Observable<any>{
        return this.catalogsRemoved.asObservable();
    }
    onNeedSyncAllCatalogs():Observable<string>{
        return this.needSyncAllCatalogs.asObservable();
    }
    onShow():Observable<string>{
        return this.show.asObservable();
    }
    onSyncMessage():Observable<string>{
        return this.syncMessage.asObservable();
    }
    onSyncAllCompleate():Observable<any>{
        return this.syncAllCompleate.asObservable();
    }
    prepareCacheCatalogs(){
        this.catalogsToProcess=[];
        this.catalogs.forEach(c=>{
            this.catalogsToProcess.push(c.catalogName);
        });
        
        this.setCacheCatalog(this.catalogsToProcess[0]);
    }
    prepareSyncCatalogs(){
        this.catalogsToProcess=[];
        this.catalogs.forEach(c=>{
            this.catalogsToProcess.push(c.catalogName);
        });
        console.log(this.catalogsToProcess);
        this.syncCatalog(this.catalogsToProcess[0],true);
        
    }
    syncCatalog(catalogName, syncAll:boolean=false){
        this.syncCatalogInProcess=true;
        if(!this.online){
          this.show.next("Debe estar conectado a internet para sincronizar el catálogo");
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
          call.unsubscribe();
          console.log(catalog);
          
          let call2=this.storageService.onObjSetted().subscribe(()=>{
            call2.unsubscribe();
            //this.show.next('Catalogo sincronizado');
            this.syncMessage.next('');
            this.setBusy(catalogName, false);
            this.removeCatalogToProcess(catalogName);
            this.syncCatalogInProcess=false;
            if(syncAll){
                if(this.catalogsToProcess.length>0)
                    this.syncCatalog(this.catalogsToProcess[0],true);
                else
                    this.syncAllCompleate.next();
                
            }
          });
          let cacheItem={
            data: catalog,
            date: StringUtils.getCurrentDate()
          };
          this.updateCacheCatalog(catalogName, cacheItem);
          this.storageService.setObject(catalogName, cacheItem);
        },error=>{
          this.show.next('Error de comunicacion, intente mas tarde!!');
          this.setBusy(catalogName, false);
        });
    }
    setCacheCatalog(catalogName){
        let call=this.storageService.onValueArrived().subscribe(catalog=>{
            call.unsubscribe();
            console.log(catalog);
            if(catalog){
                this.catalogs.forEach(c=>{
                    if(c.catalogName==catalogName){
                        c.date=catalog.date;
                        c.data=catalog.data;
                    }
                });
            }
            this.removeCatalogToProcess(catalogName);
            if(this.catalogsToProcess && this.catalogsToProcess.length>0)
                this.setCacheCatalog(this.catalogsToProcess[0]);
            else
                this.evaluateIfNeedSyncAllCatalogs();
        });
        console.log(catalogName);
        this.storageService.prepareGetObject(catalogName);
    }
    evaluateIfNeedSyncAllCatalogs(){
        let need=true;
        this.catalogs.forEach(c=>{
            if(c.data)//if almost one catalog has data not need to sync all
                need=false;
        });
        if(need)
            this.needSyncAllCatalogs.next();
    }
    removeCatalogToProcess(catalogName){
        let index=this.catalogsToProcess.indexOf(catalogName,0);
        if(index>-1){
            this.catalogsToProcess.splice(index,1);
        }
    }
    
    // syncCatalog(catalogName, syncAll=false){
    //     if(!this.online){
    //       this.show.next("Debe estar conectado a internet para sincronizar el catálogo");
    //       return;
    //     }
    //     let cacheCatalog=this.catalogs.filter(c=>c.catalogName==catalogName).shift();
    //     if(syncAll){
    //         this.removeCatalogToProcess(catalogName);
    //         console.log(this.catalogsToProcess);
    //         if(cacheCatalog.data && this.catalogsToProcess.length>0)
    //             return this.syncCatalog(this.catalogsToProcess[0],true);
    //         if(this.catalogsToProcess.length==0)
    //             this.syncAllCompleate.next();
    //     }  
            
    //     this.syncMessage.next('Sincronizando '+cacheCatalog.name+'...');
    //     this.setBusy(catalogName, true);
    //     let url=ConfigUtils.getUrlFromEndPointName(catalogName);
    //     if(cacheCatalog.requireVendor)
    //         url+='/'+this.vendorService.currentVendor.IdVendor;
    //     console.log(url);
    //     /*let call=this.http.get<any>(url).subscribe(catalog=>{
    //       call.unsubscribe();
    //       console.log(catalog);
    //       let cacheItem={
    //         data: catalog,
    //         date: StringUtils.getCurrentDate()
    //       };
    //       this.storageService.setObject(catalogName, cacheItem);
    //       if(!syncAll)
    //         this.show.next('Catalogo sincronizado');
    //       this.syncMessage.next('');
    //       this.updateCacheCatalog(catalogName, cacheItem);
    //       this.setBusy(catalogName, false);
    //     },error=>{
    //       this.show.next('Error de comunicacion, intente mas tarde!!');
    //       this.setBusy(catalogName, false);
    //     });*/
    // }
    updateCacheCatalog(catalogName, catalog){
        this.catalogs.forEach(c=>{
            if(c.catalogName==catalogName){
                c.data=catalog.data;
                c.date=catalog.date;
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
        return this.getCatalogObjByName(catalogName).data;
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
                this.needSyncAllCatalogs.next();
            }
                
        });
        this.storageService.removeObject(catalogName);
    }
}