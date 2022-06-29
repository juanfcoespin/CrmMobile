import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class UserServices {
    pin: number;
    currentUser: any;
    constructor(){}
    esUsuarioPublicoFarmacoVigilancia(){
        if(!this.currentUser)
            return true;
        return false;
    }
}
