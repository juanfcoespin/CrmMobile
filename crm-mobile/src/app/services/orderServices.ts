import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription, throwError } from 'rxjs';
import { ConfigUtils } from '../utils/configUtils';

import { NotificationServices } from './notificationServices';
import { JsonPipe } from '@angular/common';


@Injectable()
export class OrderServices{
    private urlWs: string;
    private showMessage: Subject<string>=new Subject<string>();
    private showStatusMessage: Subject<string>=new Subject<string>();
    private busy: Subject<boolean>=new Subject<boolean>();
    private ordersSetted: Subject<any[]>=new Subject<any[]>();
    private online:boolean=false;
    
    constructor(public http: HttpClient, 
                public networkService: NetworkServices,
                private notificationService: NotificationServices,
                public storageService: StorageServices){
        this.networkService.onNetworkChange().subscribe(online=>{
            this.online=online;
            // if(online)
            //     this.syncOrders();
        });
        this.urlWs= ConfigUtils.getUrlFromEndPointName('order');
    }
    onOrdersSetted():Observable<any[]>{
        return this.ordersSetted.asObservable();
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
    
    prepareOrdersToSync(orderToSave=null){
        console.log('prepareOrdersToSync');
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            
            if(orderToSave){
                if(!orders)
                    orders=[];
                orders.push(orderToSave);
                let call2=this.storageService.onObjSetted().subscribe(()=>{
                    call2.unsubscribe();
                    this.ordersSetted.next(orders);
                });
                this.storageService.setObject('orders',orders);
            }else{
                console.log('entro');
                console.log(orders);
                if(orders)
                    this.ordersSetted.next(orders);
            }
        });
        this.storageService.prepareGetObject('orders');
    }
    
    saveOrderOnCache(order){
        this.prepareOrdersToSync(order);
    }
    syncOrders(){
        if(!this.online){
            this.showMessage.next('Necesita estar conectado a internet para enviar los pedidos!!');
            return;
        }
        this.busy.next(true);
        this.showStatusMessage.next('Sincronizando pedidos...');      
        console.log(this.urlWs);
        //get orders from cache
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            let call2=this.http.post<any>(this.urlWs,orders).subscribe(resps=>{
                call2.unsubscribe();
                this.busy.next(false);
                this.showMessage.next('Se han sincronizado los pedidos con el servidor');
                this.showStatusMessage.next('');
                let i=0;
                resps.forEach(resp=>{//always num resps are equal to orders to Sync
                    console.log(resp);
                    orders[i].synchronized=(resp=='ok');
                    i++;
                });
                let orderSynchronized=orders.filter(o=>o.synchronized);
                if(orderSynchronized)
                    this.notificationService.pushNotification(-orderSynchronized.length);
                let ordersToSync=orders.filter(o=> !o.synchronized);
                if(ordersToSync.length==0){ //all orders are sync
                    let call3=this.storageService.onObjRemoved().subscribe(()=>{
                        call3.unsubscribe();
                        this.ordersSetted.next(null);
                    });
                    this.storageService.removeObject('orders');
                }else{
                    let call4=this.storageService.onObjSetted().subscribe(orders2=>{
                        call4.unsubscribe();
                        console.log(orders2);
                        this.ordersSetted.next(orders2)
                    });
                    this.storageService.setObject('orders',ordersToSync);
                }
            },
                error=>{
                    console.log(error);
                    this.busy.next(false);
                    this.showMessage.next('Error de comunicación, intente mas tarde!');
                }
            );
        })
        this.storageService.prepareGetObject('orders');
    }
 }