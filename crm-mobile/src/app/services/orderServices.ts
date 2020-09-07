import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription, throwError } from 'rxjs';
import { TabServices } from './tabServices';
import { ConfigUtils } from '../utils/configUtils';
import { catchError } from 'rxjs/operators';

@Injectable()
export class OrderServices{
    private raiseOrdersSync: Subject<any>=new Subject<any>();
    orders: any[];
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
    
    onOrdersSync():Observable<any>{
        return this.raiseOrdersSync.asObservable();
    }
    prepareOrdersToSync(){
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            this.setCacheOrders(orders);
        });
        this.storageService.prepareGetObject('orders');
    }
    setCacheOrders(orders){
        if(!orders){
            this.orders=[];
        }else{
            this.orders=orders;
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
    }
    saveOrderOnCache(order){
        this.orderToSave=order;
        this.prepareOrdersToSync(); // para siempre guardar en la lista que esta en cache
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
            this.raiseOrdersSync.next(null);
        },
            error=>{
                console.log(error);
                this.raiseOrdersSync.next('Ha ocurido un error, intente mas tarde!');
            }
        );
    }
 }