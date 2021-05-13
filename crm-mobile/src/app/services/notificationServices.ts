import { Injectable } from '@angular/core';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription } from 'rxjs';

@Injectable()
export class NotificationServices{
    
    changeNumNotification: Subject<number>=new Subject<number>();
    numNotifactions: number=0;
    
    constructor(private storageService: StorageServices){
        
    }
    prepareNotifications(){
        this.setOrdersNotification();    
    }
    setOrdersNotification(){
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            if(orders){
                orders=orders.filter(o=>o.synchronized==false);
                if(orders)
                    this.pushNotification(orders.length);
            }
            let call2=this.storageService.onValueArrived().subscribe(orders2=>{
                call2.unsubscribe();
                if(orders2){
                    this.pushNotification(orders2.length);
                }
            });
            this.storageService.prepareGetObject('ordersToUpdate'); //each order is a notification
        });
        this.storageService.prepareGetObject('orders'); //each order is a notification
    }
    pushNotification(numNotification){
        this.numNotifactions=numNotification;
        this.changeNumNotification.next(this.numNotifactions);
    }
    onNumNofificationChange():Observable<number>{
        return this.changeNumNotification.asObservable();
    }
    // puede se pagos, pedidos o cualquier objeto suceptible de estar
    // en el area de notificaciones
    saveItemOnCache(item, cacheName, deleteRequest=false){//update or insert order
        if(!item)
            return;
        let call=this.storageService.onValueArrived().subscribe(items=>{
            call.unsubscribe();
            if(!items)
                items=[];
            let idItem=items.findIndex(p=> 
                p.key==item.key);
            if(idItem>=0){
                if(deleteRequest) //delete
                    items.splice(idItem,1);
                else //edit
                    items[idItem]=item;
            } 
            else //insert
                items.push(item);
            let call2=this.storageService.onObjSetted().subscribe(()=>{
                call2.unsubscribe();
                this.showItems(items);
            });
            this.storageService.setObject(cacheName,items);
        });
        this.storageService.prepareGetObject(cacheName);
      }
      private showItems(items){
        this.pushNotification(items.length);
        //this.ordersSetted.next(orders);
      }
    
    
    
}