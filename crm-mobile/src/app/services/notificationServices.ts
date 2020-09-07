import { Injectable } from '@angular/core';
import { StorageServices } from './storageService';
import { Subject, Observable, Subscribable, Subscription } from 'rxjs';

@Injectable()
export class NotificationServices{
    changeNumNotification: Subject<number>=new Subject<number>();
    numNotifactions: number=0;
    constructor(private storageService: StorageServices){
        let call=this.storageService.onValueArrived().subscribe(orders=>{
            call.unsubscribe();
            if(orders)
                this.pushNotification(orders.length);
        });
    }
    prepareNotifications(){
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