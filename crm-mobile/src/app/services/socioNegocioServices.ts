import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigUtils } from '../utils/configUtils';

enum eDocType{
    factura="Factura",
    notaCredito="Nota Credito",
}
@Injectable()
export class SocioNegocioServices {
  constructor(
    public http: HttpClient
  ){}
  
  getProveedoresConFacturasReserva():Observable<any>{
    const url=ConfigUtils.getUrlFromEndPointName('socioNegocio')+'/getProveedoresConFacturasReserva';
    return this.http.get<any>(url);
  }
}
