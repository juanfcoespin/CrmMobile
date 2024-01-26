import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfigUtils } from '../utils/configUtils';

@Injectable()
export class MedicoServices{

  constructor(public http: HttpClient){}
  
  getmedicos(){
    let url = 'http://localhost:1769/jsonrpc'
    console.log(url)
    let obj={
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute",
        "args": ["vmf", 2, "a7400861759fe97a3c3398f3326a20c0b367fa49", "tt_visitas.medico", "search_read", [], []]
      }
    }
    const headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json');

    console.log(obj);
    return this.http.post<any>(url,obj,{headers: headers});
  }
  getmedicosBk(){
    let url = ConfigUtils.getUrlFromEndPointName('medico');
    url+='/getall';
    console.log(url)
    return this.http.get<any>(url);
  }
}


