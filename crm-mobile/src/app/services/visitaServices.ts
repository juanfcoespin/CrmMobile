import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigUtils } from '../utils/configUtils';
import { RepresentanteServices } from './representanteServices';

@Injectable()
export class VisitaServices{

  constructor(public http: HttpClient, private representanteServices:RepresentanteServices){}

  getUnidadesPorVisitar(){
    if(!RepresentanteServices.currentVisitador)
      this.representanteServices.setcurrentVisitador();
    //console.log(RepresentanteServices.currentVisitador);
    if(RepresentanteServices.currentVisitador && RepresentanteServices.currentVisitador.id){
      let url=ConfigUtils.getUrlFromEndPointName('visitador');
      url+='/getVisitasPendientesByIdRepresentante/'+RepresentanteServices.currentVisitador.id;
      //console.log(url);
      return this.http.get<any>(url);
    }
  }
  saveVisita(visita){
    let url=ConfigUtils.getUrlFromEndPointName('visitador');
    url+='/saveVisita';
      //console.log(url);
      return this.http.post<any>(url,visita);
  }
}


