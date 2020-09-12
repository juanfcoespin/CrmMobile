import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class VendorServices {
    pin: number;
    currentVendor: any;
    constructor(){}
}
