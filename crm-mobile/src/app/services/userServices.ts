import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { ConfigUtils } from '../utils/configUtils';

@Injectable()
export class UserServices {
    pin: number;
    currentUser: any;
    public static logMe:any={};
    constructor(public http: HttpClient){}
    esUsuarioPublicoFarmacoVigilancia(){
        if(!this.currentUser)
            return true;
        return false;
    }
    //se registra en el log el usuario logeado con la observacion puesta en UserServices.logMe.Obs
    log(){
        const url = ConfigUtils.getUrlFromEndPointName('user')+'/log';
        this.http.post<any>(url,UserServices.logMe).subscribe(resp=>{
            //console.log('Log: ', UserServices.logMe);
            console.log("Respuesta Log:",resp);
        })
    }
}
