import { NetworkServices } from '../services/networkServices';
import { StorageServices } from '../services/storageService';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ConfigUtils } from './configUtils';
import { StringUtils } from './stringUtils';
import { Injectable } from '@angular/core';

@Injectable()
export class CatalogUtils {
    
    cacheCatalogArrived:Subject<any>=new Subject<any>();
    
    onCacheCatalogArrived():Observable<any>{
        return this.cacheCatalogArrived.asObservable();
    }
}
