import { Injectable } from '@angular/core';
import { StorageServices } from './storageService';
import { Subject, Observable} from 'rxjs';
import { PagoServices } from './pagoServices';
import { Router } from '@angular/router';
import { PagoMsg } from '../msg/PagoMsg';


@Injectable()
export class NotificationServices{
    //list of items
    orders: any[]=[];
    pagos:  PagoMsg[]=[];
    editedPago:boolean=false;

    changeNumNotification: Subject<number>=new Subject<number>();
    numNotifactions: number=0;
    private itemsSetted: Subject<any>=new Subject<any>();
    private showMessage: Subject<string>=new Subject<string>();
    private busy: Subject<boolean>=new Subject<boolean>();
    private itemCacheDeleted:Subject<any>=new Subject<any>();
    
    onItemCacheDeleted():Observable<any>{
        return this.itemCacheDeleted.asObservable();
    }
    onItemssSetted():Observable<any>{
        return this.itemsSetted.asObservable();
    }
    onBusy():Observable<boolean>{
        return this.busy.asObservable();
    }
    onShowMessage():Observable<string>{
        return this.showMessage.asObservable();
    }
    
    constructor(
        private storageService: StorageServices,
        public pagoService: PagoServices,
        public route: Router){
        
    }
    setCacheItemEdited(cacheItemToEdit){
        switch(cacheItemToEdit.cacheName){
            case 'pagos':
                this.pagoService.pago=cacheItemToEdit.cacheItem;
                this.editedPago=true;
                this.route.navigateByUrl('tabs/pago');
                break;
        }
    }
    prepareNotifications(){
        this.prepareNotification('orders');
        this.prepareNotification('pagos');
    }
    async prepareNotification(cacheName){
        let items= await this.storageService.prepareGetObject2(cacheName);
        this.showItems(items, cacheName);
    }
    pushNotification(numNotification){
        this.numNotifactions=numNotification;
        this.changeNumNotification.next(this.numNotifactions);
    }
    onNumNofificationChange():Observable<number>{
        return this.changeNumNotification.asObservable();
    }
    // puede ser pagos, pedidos o cualquier objeto suceptible de estar
    // en el area de notificaciones
    async saveItemOnCache(item, cacheName, deleteRequest=false){//update or insert order
        if(!item)
            return;
        let items= await this.storageService.prepareGetObject2(cacheName);
        if(!items)
            items=[];
        let idItem=items.findIndex(p=> 
            p.key==item.key);
        if(idItem>=0){
            if(deleteRequest){//delete
                items.splice(idItem,1);
                this.itemCacheDeleted.next();
            }else //edit
                items[idItem]=item;
        } 
        else //insert
            items.push(item);
        let call2=this.storageService.onObjSetted().subscribe(()=>{
            call2.unsubscribe();
            this.showItems(items, cacheName);
        });
        this.setColsInfo(cacheName,items);
        this.storageService.setObject(cacheName,items);
    }
    /*saveItemOnCache(item, cacheName, deleteRequest=false){//update or insert order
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
                this.showItems(items, cacheName);
            });
            this.setColsInfo(cacheName,items);
            this.storageService.setObject(cacheName,items);
        });
        this.storageService.prepareGetObject(cacheName);
    }*/
    setColsInfo(cacheName, items){
        switch(cacheName){
          case 'pagos':
            items.forEach(item=>{
              item.col1= 'USD '+ item.totalPagado.toFixed(2);
              item.col2= item.tipoPago;
            });
            break;
        }
    }
    saveItemsOnCache(items, cacheName){
        let call=this.storageService.onObjSetted().subscribe(()=>{
            call.unsubscribe();
            this.showItems(items,cacheName);
        });
        this.storageService.setObject(cacheName,items);
    }
    private showItems(items, cacheName){
        switch(cacheName){
            case 'orders':
                this.orders=items;
                break;
            case 'pagos':
                this.pagos=items;
                break;
        }
        let numNotifactions=this.orders.length + this.pagos.length;
        this.pushNotification(numNotifactions);
    }
    
    
    
}