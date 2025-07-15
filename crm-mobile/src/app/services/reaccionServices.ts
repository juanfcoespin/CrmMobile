import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { StringUtils } from '../utils/stringUtils';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { NotificationServices } from './notificationServices';
import { StorageServices } from './storageService';
import { ConfigUtils } from '../utils/configUtils';
import { ReaccionesMsg } from '../msg/regReaccionesMsg';
import { UserServices } from './userServices';
import { computeStackId } from '@ionic/angular/directives/navigation/stack-utils';

@Injectable()
export class ReaccionServices{
  reaccion: any;
  private _clearReaccion: Subject<any>=new Subject<any>();
  private _editReaccion: Subject<any>=new Subject<any>();
  constructor(public http: HttpClient, public userService: UserServices){}
  clearReaccion(){
    this.reaccion=null;
    this._clearReaccion.next();
  }
  getLotesByCodArticulo(codArticulo){
    UserServices.logMe.Obs='Extrayendo lotes del artículo '+codArticulo;
    this.userService.log();
    let url = ConfigUtils.getUrlFromEndPointName('reacciones');
    url+='getLotesByCodArticulo/'+codArticulo;
    console.log(url);
    return this.http.get<any>(url);
  }
  onClearReaccion(){
    return this._clearReaccion.asObservable();
  }
  editReaccion(){
    this._editReaccion.next();
  }
  onEditReaccion(){
    return this._editReaccion.asObservable();
  }
  saveReaccion(){
    UserServices.logMe.Obs='Guardando Notificación de Fármaco vigilancia';
    this.userService.log();
    const url = ConfigUtils.getUrlFromEndPointName('reacciones');
    return this.http.post<any>(url,[this.reaccion]);
  }
  
  
}


