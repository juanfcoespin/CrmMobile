import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { StringUtils } from '../utils/stringUtils';
import { PagoMsg } from '../msg/PagoMsg';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { NotificationServices } from './notificationServices';
import { StorageServices } from './storageService';
import { ConfigUtils } from '../utils/configUtils';
import { ReaccionesMsg } from '../msg/regReaccionesMsg';

@Injectable()
export class BodegaServices{
  static currentPedido: any;
  constructor(public http: HttpClient){}
  getPedidosByProveedor(codProveedor){
    let url = ConfigUtils.getUrlFromEndPointName('bodega');
    url+='/getPedidosPorProveedor/'+codProveedor;
    return this.http.get<any>(url);
  }
}


