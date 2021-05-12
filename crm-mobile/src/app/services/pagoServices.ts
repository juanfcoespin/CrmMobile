import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { StringUtils } from '../utils/stringUtils';
import { PagoMsg } from '../msg/PagoMsg';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { NotificationServices } from './notificationServices';
import { StorageServices } from './storageService';
import { ConfigUtils } from '../utils/configUtils';


export class PagoServices {
  pago: PagoMsg=new PagoMsg();
  online: boolean;
  urlWs: string;
  constructor(
    public http: HttpClient, 
    public networkService: NetworkServices,
    private notificationService: NotificationServices,
    public storageService: StorageServices){
      this.networkService.onNetworkChange().subscribe(online=>{
      this.online=online;
      });
      this.urlWs= ConfigUtils.getUrlFromEndPointName('pago');
  }

  savePagoOnCache(deleteRequest=false){//update or insert order
    if(!this.pago)
        return;
    const cacheName='pagos';
    let call=this.storageService.onValueArrived().subscribe(pagos=>{
        call.unsubscribe();
        if(!pagos)
          pagos=[];
        let idPago=pagos.findIndex(p=> 
            p.key==this.pago.key);
        if(idPago>=0){
            if(deleteRequest) //delete
              pagos.splice(idPago,1);
            else //edit
              pagos[idPago]=this.pago;
        } 
        else //insert
          pagos.push(this.pago);
        let call2=this.storageService.onObjSetted().subscribe(()=>{
            call2.unsubscribe();
            this.showPagos(pagos);
        });
        this.storageService.setObject(cacheName,pagos);
    });
    this.storageService.prepareGetObject(cacheName);
  }
  private showPagos(pagos){
    this.notificationService.pushNotification(pagos.length);
    //this.ordersSetted.next(orders);
}
}


