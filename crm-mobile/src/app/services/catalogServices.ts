import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject, Subscription } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { StringUtils } from '../utils/stringUtils';
import { ConfigUtils } from '../utils/configUtils';
import { CatalogUtils } from '../utils/catalogUtils';

export class CatalogServices{
    private urlWs: string;
    private catalogName: string;
    private catalogArrived: Subject<any>;
    private imposibleObtainCatalog: Subject<any>;
    private imposibleObtainCatalogSended: boolean;
    private wsSubscriber: Subscription;
    private cacheSubscriber: Subscription;
    private catalogSetted:boolean;
    private busy:boolean;
    catalogDate: string;
    constructor(public http: HttpClient, public ns: NetworkServices,
                public storageService: StorageServices, 
                endPointName: string, public catalogUtils: CatalogUtils){
        this.initVariables(endPointName);
        this.ns.onNetworkChange().subscribe(online=>{
            this.tryToDownloadCatalog(online);
        });
        this.cacheSubscriber = this.storageService.onValueArrived().subscribe(cacheCatalog=>{
            this.cacheSubscriber.unsubscribe();
            this.setCacheCatalog(cacheCatalog);
        });
        this.busy=true;
    }
    prepareToGetCatalog(){
        this.storageService.prepareGetObject(this.catalogName);
    }
    tryToDownloadCatalog(online){
        if(!this.catalogSetted && this.urlWs){
            if(online){
                if(!this.busy && !this.catalogSetted){
                    this.setCatalogFromWs();
                }
            }else if(!this.imposibleObtainCatalogSended){
                this.imposibleObtainCatalog.next()
                this.imposibleObtainCatalogSended=true;
            }
        }
    }
    initVariables(endPointName){
        this.catalogSetted=false;
        this.busy=false;
        this.catalogName=endPointName;
        this.urlWs=  ConfigUtils.getUrlFromEndPointName(endPointName);
        this.catalogArrived=new Subject<any>();
        this.imposibleObtainCatalog=new Subject<any>();
    }
 
    onCatalogArrived():Observable<any>{
        return this.catalogArrived.asObservable();
    }
    onImposibleObtainCatalog():Observable<any>{
        return this.imposibleObtainCatalog.asObservable();
    }
    setCacheCatalog(cacheCatalog){
        if(cacheCatalog){
            let catalog=cacheCatalog.data;
            this.catalogDate=cacheCatalog.date;
            console.log('from cache');
            // console.log(catalog)
            this.catalogSetted=true;
            this.catalogArrived.next(catalog);
        }   
        this.busy=false;
    }
    setCatalogFromWs(){
        try{
            this.busy=true;
            console.log('call ws: '+this.urlWs);
            this.wsSubscriber= this.http.get<any>(this.urlWs).subscribe(catalog=>{
                this.wsSubscriber.unsubscribe();
                console.log('from ws');
                // console.log(catalog);
                let cacheItem={
                    data: catalog,
                    date: StringUtils.getCurrentDate()
                };
                this.catalogDate=cacheItem.date;
                this.storageService.setObject(this.catalogName, cacheItem);
                this.catalogUtils.cacheCatalogArrived.next();
                this.catalogSetted=true;
                this.catalogArrived.next(catalog);
                this.busy=false;
            });
        }catch(error){
            console.log(error);
        }
    }
    getCatalogDate(){}
}