import { Injectable } from "@angular/core";
import { Subject, Observable } from 'rxjs';

@Injectable()
export class TabServices {
    private raiseNotificacionTab: Subject<any>;
    constructor(){
        this.raiseNotificacionTab=new Subject<any>();
    }   
    selectTab(tabItem: eTabItem){
        switch(tabItem){
            case eTabItem.Notification:
                this.raiseNotificacionTab.next();
            break;
        }
    }
    onNotificationTabSelected():Observable<any>{
        return this.raiseNotificacionTab.asObservable();
    }

}

export enum eTabItem{
    Home,
    Client,
    Notification,
    Config
}