import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { ConfigUtils } from '../utils/configUtils';

@Injectable()
export class SolicitudTrasladoServices {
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
    getSts_OfLiberadas(){
        const url = ConfigUtils.getUrlFromEndPointName('solicitudTransferencia')+'/getST_OF_Liberadas';
        return this.http.get<any>(url);
    }
}
