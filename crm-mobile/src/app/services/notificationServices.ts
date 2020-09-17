import { Injectable } from '@angular/core';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription } from 'rxjs';
import { NetworkServices } from './networkServices';

@Injectable()
export class NotificationServices{
    
    changeNumNotification: Subject<number>=new Subject<number>();
    numNotifactions: number=0;
    private editOrder: Subject<any>=new Subject<any>();    
    
    constructor(private storageService: StorageServices){
        
    }
    onEditOrder():Observable<any>{
        return this.editOrder.asObservable();
    }
    notifyEditOrder(){
        this.editOrder.next();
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
        this.numNotifactions+=numNotification;
        this.changeNumNotification.next(this.numNotifactions);
    }
    onNumNofificationChange():Observable<number>{
        return this.changeNumNotification.asObservable();
    }
    
    
    
}