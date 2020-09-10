import { Injectable } from '@angular/core';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription } from 'rxjs';
import { NetworkServices } from './networkServices';

@Injectable()
export class NotificationServices{
    
    changeNumNotification: Subject<number>=new Subject<number>();
    numNotifactions: number=0;
    private online:boolean=false;
    
    
    constructor(private storageService: StorageServices, networkService: NetworkServices){
        networkService.onNetworkChange().subscribe(online=>{
            this.online=online;
        })
    }
    prepareNotifications(){
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            if(orders){
                orders=orders.filter(o=>o.synchronized==false);
                if(orders)
                    this.pushNotification(orders.length);
            }
                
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