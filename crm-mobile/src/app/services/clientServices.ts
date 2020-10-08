import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable()
export class ClientServices {
    selectedClient: any;
    selectClient: Subject<any>=new Subject<any>();
    private _selectMenuItem: Subject<string>=new Subject<string>();
    
    constructor(){
        
    }
    selectMenuItem(menuItemTitle){
        this._selectMenuItem.next(menuItemTitle);
    }
    onSelectMenuItem():Observable<any>{
        return this._selectMenuItem.asObservable();
    }
    onSelectedClient():Observable<any>{
        return this.selectClient.asObservable();
    }
}
