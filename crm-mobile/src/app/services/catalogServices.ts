import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject, Subscription } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Injectable()
export class CatalogServices{
    private urlWs: string;
    private catalogName: string;
    private online: boolean;
    private catalogArrived: Subject<any>;
    private imposibleObtainCatalog: Subject<any>;
    private imposibleObtainCatalogSended: boolean;
    private catalog:any =null;
    private busy:boolean;
    private wsSubscriber: Subscription;
    constructor(
        public http: HttpClient, public ns: NetworkServices,
        public storage: StorageServices, urlWs: string, catalogName: string){
        this.catalogName=catalogName;
        this.urlWs=urlWs;
        ns.onNetworkChange().subscribe(online=>{
            this.online=online;
            if(!this.catalog && !this.busy)
                this.setCatalog();
        });
        this.catalogArrived=new Subject<any>();
        this.imposibleObtainCatalog=new Subject<any>();
    }
    onCatalogArrived():Observable<any>{
        return this.catalogArrived.asObservable();
    }
    onImposibleObtainCatalog():Observable<any>{
        return this.imposibleObtainCatalog.asObservable();
    }
    async setCatalog(){
       this.busy=true;
       let cacheItem = await this.storage.getObject(this.catalogName); 
       if(cacheItem){
        console.log('from cache');
        console.log(cacheItem);
        this.catalog=cacheItem.data;
        this.catalogArrived.next(this.catalog);
        this.busy=false;
       }else
        this.setCatalogFromWs();
    }
    setCatalogFromWs(){
        try{
            this.busy=true;
            if(!this.online){
                if(!this.imposibleObtainCatalogSended){
                    this.imposibleObtainCatalog.next();
                    this.imposibleObtainCatalogSended=true;
                }
                this.busy=false;
                return;
            }
            this.wsSubscriber= this.http.get<any>(this.urlWs).subscribe(catalog=>{
                this.wsSubscriber.unsubscribe();
                this.catalog=catalog;
                console.log('from ws');
                console.log(this.catalog);
                let cacheItem:any ={};
                cacheItem.data=this.catalog;
                cacheItem.date=new Date();
                this.storage.setObject(this.catalogName,cacheItem);
                this.catalogArrived.next(this.catalog);
            });
        }catch(error){
            console.log(error);
        }
        this.busy=false;
    }
}