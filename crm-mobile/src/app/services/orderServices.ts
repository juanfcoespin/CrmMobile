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
    private ordersToSyncSetted: Subject<any[]>=new Subject<any[]>();
    private ordersToUpdateSetted: Subject<any[]>=new Subject<any[]>();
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
    onOrdersToSyncSetted():Observable<any[]>{
        return this.ordersToSyncSetted.asObservable();
    }
    onOrdersToUpdateSetted():Observable<any[]>{
        return this.ordersToUpdateSetted.asObservable();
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
    
    prepareOrdersToSync(orderToSave=null, toUpdateLater=false){
        let cacheName=this.getCacheName(toUpdateLater);
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            if(orderToSave){
                if(!orders)
                    orders=[];
                orders.push(orderToSave);
                let call2=this.storageService.onObjSetted().subscribe(()=>{
                    call2.unsubscribe();
                    this.showOrders(orders,toUpdateLater);
                });
                this.storageService.setObject(cacheName,orders);
            }else{
                this.showOrders(orders,toUpdateLater);
            }
        });
        this.storageService.prepareGetObject(cacheName);
    }
    getCacheName(toUpdateLater){
        return toUpdateLater ? 'ordersToUpdate' : 'orders';
    }
    removeOrderFromCache(order, toUpdateLater){
        let cacheName=this.getCacheName(toUpdateLater);
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            console.log(orders);
            console.log(order);
            call.unsubscribe();
            if(orders){
                let idToDelete=orders.findIndex(o=> 
                    o.orderDate==order.orderDate && o.CodCliente==order.CodCliente);
                    console.log(idToDelete);
                if(idToDelete>=0){
                    orders.splice(idToDelete,1);
                    console.log(orders);
                }
            }
        });
        this.storageService.prepareGetObject(cacheName);
    }
    private showOrders(orders, toUpdateLater){
        if(toUpdateLater){
            this.ordersToUpdateSetted.next(orders);
        }
        else{
            this.ordersToSyncSetted.next(orders);
        }
    }
    saveOrderOnCache(order, toUpdateLater){
        this.prepareOrdersToSync(order, toUpdateLater);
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
                        this.ordersToSyncSetted.next(null);
                    });
                    this.storageService.removeObject('orders');
                }else{
                    let call4=this.storageService.onObjSetted().subscribe(()=>{
                        call4.unsubscribe();
                        this.ordersToSyncSetted.next(ordersToSync)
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