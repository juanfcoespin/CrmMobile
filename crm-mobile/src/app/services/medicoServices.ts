import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class MedicoServices{

  constructor(public http: HttpClient){}

  getmedicos(){
    //let url= 'http://vmf.jbp.com.ec/jsonrpc';
    let url= 'http://localhost/jsonrpc';
    let obj={
      jsonrpc: '2.0',
      method: 'call',
      params: {
        service: "object",
        method: "execute",
        args: ["vmf.jbp.com.ec", 2, "AtLsV971*", "tt_visitas.medico", "search_read", [], []]
      }
    };
    return this.http.post<any>(url,obj);
  }
}


