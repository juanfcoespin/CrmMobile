import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class OrderServices{
    private ordersToSync: Subject<any>;
    private orderSaved:any;
    constructor(public http: HttpClient, 
                public ns: NetworkServices,
                public storageService: StorageServices){
        this.ordersToSync=new Subject<any>();
        this.storageService.onValueArrived().subscribe(orders=>{
            if(orders){
                orders = orders.filter(o=>o.synchronized==false);
            }
            if(!orders)
                orders=[];
            if(this.orderSaved){ //when saved order from order page
                orders.push(this.orderSaved);
                this.storageService.setObject('orders',orders);
                this.orderSaved=null;
            }
            this.ordersToSync.next(orders);
        });
    }
    saveOrderOnCache(order){
        this.orderSaved=order;
        this.storageService.prepareGetObject('orders');
    }
    onOrdersToSyncArrived():Observable<any>{
        return this.ordersToSync.asObservable();
    }
    prepareOrdersToSync(){
        this.storageService.prepareGetObject('orders');
    }
}