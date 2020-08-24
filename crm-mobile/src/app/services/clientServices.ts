import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { CatalogServices } from './catalogServices';

@Injectable()
export class ClientServices extends CatalogServices{
    public selectedClient: any;
    public selectClient: Subject<any>;
    constructor(public http: HttpClient, public ns: NetworkServices, public storage: StorageServices){
        super(http,ns,storage,'http://services.jbp.com.ec/api/socioNegocio/getBycodVendedor/24','clients');
        this.selectClient=new Subject<any>();
    }
    onSelectedClient():Observable<any>{
        return this.selectClient.asObservable();
    }
}