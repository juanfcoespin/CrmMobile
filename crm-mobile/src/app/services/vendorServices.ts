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
export class VendorServices {
    pin: number;
    currentVendor: any;
    constructor(){}
    
}
