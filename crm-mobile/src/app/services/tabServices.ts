import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import {eActionPages} from '../msg/pageMsg';

@Injectable()
export class TabServices{
    _marcAsTouched: Subject<string>=new Subject<string>();
    _setCurrentPage: Subject<eActionPages>=new Subject<eActionPages>();
    
    constructor(){}

    setCurrentPage(page: eActionPages){
        this._setCurrentPage.next(page);
    }
    onPageChange():Observable<eActionPages>{
        return this._setCurrentPage.asObservable();
    }

    marcAsTouched(tabTitle){
        this._marcAsTouched.next(tabTitle);
    }
    onMarcAsTouched():Observable<string>{
        return this._marcAsTouched.asObservable();
    }
    

}
