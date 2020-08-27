import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription } from 'rxjs';
import { TabServices } from './tabServices';
import { ConfigUtils } from '../utils/configUtils';

@Injectable()
export class OrderServices{
    private ordersToSync: Subject<any>=new Subject<any>();
    private raiseOrdersSync: Subject<any>=new Subject<any>();
    orders: any[];
    private ordersCacheSubs: Subscription;
    private orderToSave:any;
    private urlWs: string;
    
    
    constructor(public http: HttpClient, 
                public ns: NetworkServices,
                public storageService: StorageServices,
                private tabService: TabServices){
        this.tabService.onNotificationTabSelected().subscribe(()=>{
            this.prepareOrdersToSync(); //to load orders from cache when select notification tab
        });
        this.urlWs= ConfigUtils.getUrlFromEndPointName('order');
    }
    onOrdersToSyncArrived():Observable<any>{
        return this.ordersToSync.asObservable();
    }
    onOrdersSync():Observable<any>{
        return this.raiseOrdersSync.asObservable();
    }
    prepareOrdersToSync(){
        this.ordersCacheSubs=this.storageService.onValueArrived().subscribe(cacheCatalog=>{
            this.ordersCacheSubs.unsubscribe();
            this.setCacheOrders(cacheCatalog);
        });
        this.storageService.prepareGetObject('orders');
    }
    setCacheOrders(cacheCatalog){
        if(!cacheCatalog){
            this.orders=[];
        }else{
            this.orders=cacheCatalog;
            if(this.orders && this.orders.length>0){
                this.orders = this.orders.filter(o=>o.synchronized==false);
            }
            if(!this.orders)
                this.orders=[];
        }
        if(this.orderToSave){
            this.orders.push(this.orderToSave);
            this.orderToSave=null;
            this.storageService.setObject('orders',this.orders);
        }
        this.ordersToSync.next(this.orders);
    }
    saveOrderOnCache(order){
        this.orderToSave=order;
        this.prepareOrdersToSync();
    }
    syncOrders(){
        console.log(this.orders);
        let call=this.http.post<any>(this.urlWs,this.orders).subscribe(resps=>{
            call.unsubscribe();
            console.log(resps);
            let i=0;
            resps.forEach(resp=>{
                console.log(resp);
                if(resp=='ok')
                    this.orders[i].synchronized=true;
                i++;
            });
            this.storageService.setObject('orders',this.orders);
            this.raiseOrdersSync.next();
            this.prepareOrdersToSync();
        });
    }
}