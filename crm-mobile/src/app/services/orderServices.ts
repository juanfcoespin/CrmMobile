import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class OrderServices{
    private ordersArrived: Subject<any>;
    constructor(public http: HttpClient, public ns: NetworkServices,public storage: StorageServices){
        this.ordersArrived=new Subject<any>();
        this.prepareOrdersFromCache();
    }
    
    async saveOrderOnCache(order){
        let orders = await this.storage.getObject('orders');
        if(!orders){
            orders=[];
        }
        orders.push(order);
        this.storage.setObject('orders',orders);
        this.prepareOrdersFromCache();
    }
    onOrdersArrived():Observable<any>{
        return this.ordersArrived.asObservable();
    }
    async prepareOrdersFromCache(){
        let orders = await this.storage.getObject('orders');
        if(orders){
            this.ordersArrived.next(orders);
        }
    }
}