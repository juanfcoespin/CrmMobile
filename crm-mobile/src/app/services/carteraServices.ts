import { Network } from '@ionic-native/network/ngx';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { CatalogServices } from './catalogServices';
import { CatalogUtils } from '../utils/catalogUtils';


@Injectable()
export class CarteraServices extends CatalogServices{
    
    constructor(public http: HttpClient, public ns: NetworkServices, 
                public storage: StorageServices, public catalogUtils: CatalogUtils){
        super(http,ns,storage,'cartera', catalogUtils);
    }

}
