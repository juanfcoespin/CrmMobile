import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable()
export class ClientServices {
    selectedClient: any;
    private _selectClient: Subject<any>=new Subject<any>();
    private _selectMenuItem: Subject<string>=new Subject<string>();
    
    constructor(){
        
    }
    selectClient(client){
        this.selectedClient=client;
        this._selectClient.next(client);
    }
    selectMenuItem(menuItemTitle){
        this._selectMenuItem.next(menuItemTitle);
    }
    onSelectMenuItem():Observable<any>{
        return this._selectMenuItem.asObservable();
    }
    onSelectedClient():Observable<any>{
        return this._selectClient.asObservable();
    }
}
