import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription, throwError } from 'rxjs';
import { ConfigUtils } from '../utils/configUtils';

import { NotificationServices } from './notificationServices';
import { JsonPipe } from '@angular/common';
import { eCacheOrderType, eOrderItemAction, Order } from '../msg/orderMsg';
import { CatalogServices } from './catalogServices';
import { Router } from '@angular/router';
import { ClientServices } from './clientServices';


@Injectable()
export class OrderServices{
    
    private urlWs: string;
    private showMessage: Subject<string>=new Subject<string>();
    private showStatusMessage: Subject<string>=new Subject<string>();
    private busy: Subject<boolean>=new Subject<boolean>();
    private ordersToSyncSetted: Subject<any[]>=new Subject<any[]>();
    private ordersToUpdateSetted: Subject<any[]>=new Subject<any[]>();
    private _clearCurrentOrder: Subject<any[]>=new Subject<any[]>();

    private online:boolean=false;
    private _removeOrderToUpdateFromCache:Subject<any>=new Subject<any>();
    private cacheOrderEdited:Subject<any>=new Subject<any>();
    private _sendOrderToEdit:Subject<any>=new Subject<any>();
    isEditing:boolean=false; //when user press other buton like back or client tab. Used to prevent lost data of current order
    
    constructor(public http: HttpClient, 
                public networkService: NetworkServices,
                private notificationService: NotificationServices,
                public storageService: StorageServices,
                private catalogService: CatalogServices,
                private route: Router,
                private clientService: ClientServices){
        this.networkService.onNetworkChange().subscribe(online=>{
            this.online=online;
            // if(online)
            //     this.syncOrders();
        });
        this.urlWs= ConfigUtils.getUrlFromEndPointName('order');
    }
    sendOrderToView(me){
        this._sendOrderToEdit.next(me);
    }
    onSendOrderToEdit():Observable<any>{
        return this._sendOrderToEdit.asObservable();
    }
    onClearCurrentOrder():Observable<any>{
        return this._clearCurrentOrder.asObservable();
    }
    clearCurrentOrder(){
        this._clearCurrentOrder.next();
    }
    onCacheOrderEdited():Observable<any>{
        return this.cacheOrderEdited.asObservable();
    }
    onRemoveOrderToUpdateFromCache():Observable<any>{
        return this._removeOrderToUpdateFromCache.asObservable();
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
    
    prepareCacheOrders(orderToSave=null, toUpdateLater=false){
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
        this.editOrderFromCache(order,toUpdateLater,eOrderItemAction.Delete);
    }
    updateOrderFromCache(order, toUpdateLater){
        this.editOrderFromCache(order,toUpdateLater,eOrderItemAction.Edit);
    }
    private editOrderFromCache(order: Order, toUpdateLater: boolean, crudAction: eOrderItemAction) {
        let cacheName=this.getCacheName(toUpdateLater);
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            if(orders){
                let idOrder=orders.findIndex(o=> 
                    o.orderDate==order.orderDate && o.CodCliente==order.CodCliente);
                if(idOrder>=0){
                    if(crudAction==eOrderItemAction.Delete)
                        orders.splice(idOrder,1);
                    if(crudAction==eOrderItemAction.Edit)
                        orders[idOrder]=order;
                    let call2=this.storageService.onObjSetted().subscribe(()=>{
                        call2.unsubscribe();
                        this.showOrders(orders,toUpdateLater);
                        this.cacheOrderEdited.next();
                    });
                    this.storageService.setObject(cacheName,orders);
                }
            }
        });
        this.storageService.prepareGetObject(cacheName);
    }
    removeOrderToUpdateFromCache(){
        let call=this.storageService.onObjRemoved().subscribe(()=>{//to prevent to load a updated order after do save action
          call.unsubscribe();
          this._removeOrderToUpdateFromCache.next();
        });
        this.storageService.removeObject('orderToEdit');
    }
    private showOrders(orders, toUpdateLater){
        if(toUpdateLater){
            this.ordersToUpdateSetted.next(orders);
        }else{
            this.ordersToSyncSetted.next(orders);
        }
    }
    saveOrderOnCache(order, toUpdateLater){
        console.log('saveOrderOnCache-toUpdate');
        console.log(toUpdateLater);
        this.prepareCacheOrders(order, toUpdateLater);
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
                
                this.showStatusMessage.next('');
                let i=0;
                let msgNotSync='';
                resps.forEach(resp=>{//always num resps are equal to orders to Sync
                    console.log(resp);
                    if(resp=='ok')
                        orders[i].synchronized=true;
                    else{
                        orders[i].synchronized=false;
                        msgNotSync+=orders[i].CodCliente+' USD '+orders[i].total+ ': '+resp;
                    }
                    i++;
                });
                let orderSynchronized=orders.filter(o=>o.synchronized);
                this.saveSyncronizedOrdersOnCache(orderSynchronized)
                if(orderSynchronized)
                    this.notificationService.pushNotification(-orderSynchronized.length);
                let ordersToSync=orders.filter(o=> !o.synchronized);
                if(!ordersToSync || ordersToSync.length==0)
                    this.showMessage.next('Se han sincronizado todos los pedidos');
                else{
                    this.showMessage.next('Al menos una orden no se sincronizó reporte lo siguiente al administrador del sistema: '+msgNotSync);
                }
                if(ordersToSync==[] || ordersToSync.length==0){ //all orders are sync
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
    saveSyncronizedOrdersOnCache(ordersSynchronized: any) {
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            if(!orders)
                orders=[];
            ordersSynchronized.forEach(order => {
                orders.push(order);
            });
            let call2=this.storageService.onObjSetted().subscribe(()=>{
                call2.unsubscribe();
                console.log("Sync Orders saved on cache");
            });
            this.storageService.setObject("syncOrders",orders);
        });
        this.storageService.prepareGetObject("syncOrders");
    }
    showSelectedOrderOnOrderPage(slidingItem, order, cacheName, cacheType: eCacheOrderType){
        slidingItem.close();
        console.log('call to delete')
        let call=this.storageService.onObjRemoved().subscribe(()=>{
        call.unsubscribe();
        console.log('deleted');
        this.clientService.selectedClient=this.getClientFromOrder(order);
        let call2=this.storageService.onObjSetted().subscribe(()=>{
            call2.unsubscribe();
            var me: any={};
            me.order=order;
            me.cacheType=cacheType;
            this.sendOrderToView(me);
            this.route.navigateByUrl('tabs/order');
        });
        this.storageService.setObject(cacheName,order);
        });
        this.storageService.removeObject(cacheName);
    }
    getClientFromOrder(order: any): any {
        let clients=this.catalogService.getCatalogByName('clients');
        let ms=clients.filter(c=>c.id==order.CodCliente).shift();
        return ms;
    }
 }