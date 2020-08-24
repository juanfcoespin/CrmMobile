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
    private catalogSetted:boolean;
    private busy:boolean;
    constructor(public http: HttpClient, public ns: NetworkServices,
                public storage: StorageServices, urlWs: string, catalogName: string){
        this.busy=false;
        this.catalogSetted=false;
        this.catalogName=catalogName;
        this.urlWs=urlWs;
        ns.onNetworkChange().subscribe(online=>{
            if(!this.busy && !this.catalogSetted && online)
                this.setCatalogFromWs();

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
        this.catalogSetted=true;
        console.log('from cache');
        console.log(cacheItem);
        let catalog=cacheItem.data;
        this.catalogArrived.next(catalog);
       }
       this.busy=false;
    }
    setCatalogFromWs(){
        try{
            this.wsSubscriber= this.http.get<any>(this.urlWs).subscribe(catalog=>{
                this.wsSubscriber.unsubscribe();
                this.catalogSetted=true;
                console.log('from ws');
                console.log(catalog);
                let cacheItem:any ={};
                cacheItem.data=catalog;
                cacheItem.date=StringUtils.getCurrentDate();
                this.storage.setObject(this.catalogName,cacheItem);
                this.catalogArrived.next(catalog);
            });
        }catch(error){
            console.log(error);
        }
     }
}