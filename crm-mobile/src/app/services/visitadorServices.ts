import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigUtils } from '../utils/configUtils';
import { CatalogServices } from './catalogServices';

@Injectable()
export class VisitadorServices{
  
  static currentVisitador: any;
  constructor(private catalogServices:CatalogServices){}

  setcurrentVisitador(){
      VisitadorServices.currentVisitador = this.catalogServices.getCatalogByName("infoVisitador");
  }
}


