import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable()
export class ClientServices {
    public selectedClient: any;
    public selectClient: Subject<any>;
    
    constructor(){
        this.selectClient=new Subject<any>();
    }
    onSelectedClient():Observable<any>{
        return this.selectClient.asObservable();
    }
}
