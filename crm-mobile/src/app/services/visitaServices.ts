import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfigUtils } from '../utils/configUtils';
import { RepresentanteServices } from './representanteServices';

@Injectable()
export class VisitaServices{
  static cacheVisita:any={};
  static currentRuta:any={};
  constructor(public http: HttpClient, private representanteServices:RepresentanteServices){}

}


