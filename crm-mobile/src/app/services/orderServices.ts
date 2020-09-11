import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription, throwError } from 'rxjs';
import { TabServices } from './tabServices';
import { ConfigUtils } from '../utils/configUtils';

import { NotificationServices } from './notificationServices';


@Injectable()
export class OrderServices{
    private raiseOrdersSync: Subject<any>=new Subject<any>();
    orders: any[];
    private orderToSave:any;
    private urlWs: string;
    private showMessage: Subject<string>=new Subject<string>();
    private showStatusMessage: Subject<string>=new Subject<string>();
    private busy: Subject<boolean>=new Subject<boolean>();
    private orderSetted: Subject<any>=new Subject<any>();
    private online:boolean=false;
    
    constructor(public http: HttpClient, 
                public networkService: NetworkServices,
                private notificationService: NotificationServices,
                public storageService: StorageServices,
                private tabService: TabServices){
        this.networkService.onNetworkChange().subscribe(online=>{
            this.online=online;
            // if(online)
            //     this.syncOrders();
        });
        this.tabService.onNotificationTabSelected().subscribe(()=>{
            this.prepareOrdersToSync(); //to load orders from cache when select notification tab
        });
        this.urlWs= ConfigUtils.getUrlFromEndPointName('order');
    }
    onOrdersSetted():Observable<any>{
        return this.orderSetted.asObservable();
    }
    onBusy():Observable<boolean>{
        return this.busy.asObservable();
    }
    onShowMessage():Observable<string>{
        return this.showMessage.asObservable();
    }
    onShowStatusMessage():Observable<string>{
        return this.showStatusMessage.asObservable();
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
    //only orders to sync are stored on cache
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
        }
        let call=this.storageService.onObjSetted().subscribe(()=>{
            call.unsubscribe();
            this.orderSetted.next();
        });
        this.storageService.setObject('orders',this.orders);
    }
    saveOrderOnCache(order){
        this.orderToSave=order;
        this.prepareOrdersToSync(); // para siempre guardar en la lista que esta en cache
    }
    syncOrders(){
        if(!this.online){
            this.showMessage.next('Necesita estar conectado a internet para enviar los pedidos!!');
            return;
        }
        if(!this.orders || this.orders.length==0)
            return;
        console.log(this.urlWs);
        this.busy.next(true);
        this.showStatusMessage.next('Sincronizando pedidos...');      
        let call=this.http.post<any>(this.urlWs,this.orders).subscribe(resps=>{
            call.unsubscribe();
            let i=0;
            resps.forEach(resp=>{//always num resps is equal to orders to Sync
                console.log(resp);
                if(resp=='ok')
                    this.orders[i].synchronized=true;
                i++;
            });
            this.storageService.setObject('orders',this.orders);
            this.prepareOrdersToSync();
            console.log(this.orders);
            let orderSynchronized=this.orders.filter(o=>o.synchronized==true);
            if(orderSynchronized)
                this.notificationService.pushNotification(-orderSynchronized.length);
            this.showMessage.next('Se han sincronizado los pedidos con el servidor');
            this.showStatusMessage.next('');
            this.busy.next(false);
            //this.prepareOrdersToSync();
            this.raiseOrdersSync.next(null);
        },
            error=>{
                console.log(error);
                this.busy.next(false);
                this.showMessage.next('Error de comunicación, intente mas tarde!');
            }
        );
        
    }
 }