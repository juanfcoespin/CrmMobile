import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { CatalogServices } from './catalogServices';
import { CatalogUtils } from '../utils/catalogUtils';

@Injectable()
export class ClientServices extends CatalogServices{
    public selectedClient: any;
    public selectClient: Subject<any>;
    
    constructor(public http: HttpClient, public ns: NetworkServices, 
                public storage: StorageServices, public catalogUtils: CatalogUtils){
        super(http,ns,storage,'clients', catalogUtils);
        this.selectClient=new Subject<any>();
    }
    onSelectedClient():Observable<any>{
        return this.selectClient.asObservable();
    }
}
