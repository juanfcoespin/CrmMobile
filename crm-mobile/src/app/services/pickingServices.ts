import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigUtils } from '../utils/configUtils';

@Injectable()
export class PickingServices {
    static currentComponent: any;
    static currentCampania: any;
    static currentCampaniaOfs: any[] = [];

    constructor(public http: HttpClient) {}

    /**
     * Obtiene el listado de campañas activas desde el endpoint configurado.
     */
    getCampanias(): Observable<any> {
        const url = ConfigUtils.getUrlFromEndPointName('campania') + '/activas';
        console.log(url);
        return this.http.get<any>(url);
    }

    /**
     * Obtiene las órdenes de fabricación asociadas a una campaña.
     */
    getOfsByCampania(idCampania: number): Observable<any> {
        const url = ConfigUtils.getUrlFromEndPointName('campania') + '/' + idCampania;
        console.log(url);
        return this.http.get<any>(url);
    }
}
