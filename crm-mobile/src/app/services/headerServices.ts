import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class HeaderServices{
    changeTitle: Subject<string>;
    showBackToClient: Subject<boolean>;
    constructor(){
        this.changeTitle=new Subject<string>();
        this.showBackToClient = new Subject<boolean>();
    }
    onChangeTitle():Observable<string>{
        return this.changeTitle.asObservable();
    }
    onShowBackToClient():Observable<boolean>{
        return this.showBackToClient.asObservable();
    }

}
