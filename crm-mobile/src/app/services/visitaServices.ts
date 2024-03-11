import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigUtils } from '../utils/configUtils';
import { VisitadorServices } from './visitadorServices';

@Injectable()
export class VisitaServices{

  constructor(public http: HttpClient, private visitadorService:VisitadorServices){}

  getUnidadesPorVisitar(){
    if(!VisitadorServices.currentVisitador)
      this.visitadorService.setcurrentVisitador();
    console.log(VisitadorServices.currentVisitador);
    if(VisitadorServices.currentVisitador && VisitadorServices.currentVisitador.id){
      let url=ConfigUtils.getUrlFromEndPointName('visitador');
      url+='/getVisitasPendientesByIdRepresentante/'+VisitadorServices.currentVisitador.id;
      console.log(url);
      return this.http.get<any>(url);
    }
  }
}


