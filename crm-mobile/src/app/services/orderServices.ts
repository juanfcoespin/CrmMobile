import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class OrderServices{
    private ordersToSync: Subject<any>;
    constructor(public http: HttpClient, public ns: NetworkServices,public storage: StorageServices){
        this.ordersToSync=new Subject<any>();
    }
    
    async saveOrderOnCache(order){
        let orders = await this.storage.getObject('orders');
        if(!orders){
            orders=[];
        }
        orders.push(order);
        this.storage.setObject('orders',orders);
        this.ordersToSync.next(orders);
    }
    onPrepareOrdersToSync():Observable<any>{
        return this.ordersToSync.asObservable();
    }
    async prepareOrdersToSync(){
        let orders = await this.storage.getObject('orders');
        if(orders){
            orders = orders.filter(o=>o.synchronized==false);
        }
        this.ordersToSync.next(orders);
    }
}