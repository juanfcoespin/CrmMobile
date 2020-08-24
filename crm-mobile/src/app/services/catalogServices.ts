import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject, Subscription } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { StringUtils } from '../utils/stringUtils';

@Injectable()
export class CatalogServices{
    private urlWs: string;
    private catalogName: string;
    private catalogArrived: Subject<any>;
    private imposibleObtainCatalog: Subject<any>;
    private imposibleObtainCatalogSended: boolean;
    private wsSubscriber: Subscription;
    private cacheSubscriber: Subscription;
    private online:boolean;
    constructor(public http: HttpClient, public ns: NetworkServices,
                public storageService: StorageServices, urlWs: string, catalogName: string){
        this.online=false;
        this.catalogName=catalogName;
        this.urlWs=urlWs;
        this.catalogArrived=new Subject<any>();
        this.imposibleObtainCatalog=new Subject<any>();
        this.ns.onNetworkChange().subscribe(online=>this.online);
        this.cacheSubscriber = this.storageService.onValueArrived().subscribe(cacheCatalog=>{
            this.cacheSubscriber.unsubscribe();
            if(cacheCatalog){
                let catalog=cacheCatalog.data;
                console.log('from cache');
                console.log(catalog)
                this.catalogArrived.next(catalog);
            }else{
                if(this.online){
                    console.log(this.online);
                    this.setCatalogFromWs();
                }else
                    this.imposibleObtainCatalog.next()
            }
                
        });
        this.storageService.prepareGetObject(this.catalogName);
    }
    onCatalogArrived():Observable<any>{
        return this.catalogArrived.asObservable();
    }
    onImposibleObtainCatalog():Observable<any>{
        return this.imposibleObtainCatalog.asObservable();
    }
    
    setCatalogFromWs(){
        try{
            this.wsSubscriber= this.http.get<any>(this.urlWs).subscribe(catalog=>{
                this.wsSubscriber.unsubscribe();
                console.log('from ws');
                console.log(catalog);
                let cacheItem:any ={};
                cacheItem.data=catalog;
                cacheItem.date=StringUtils.getCurrentDate();
                this.storageService.setObject(this.catalogName,cacheItem);
                this.catalogArrived.next(catalog);
            });
        }catch(error){
            console.log(error);
        }
    }
}