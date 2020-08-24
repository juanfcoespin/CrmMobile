import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';
import { Subject, Observable } from 'rxjs';

@Injectable()
export class StorageServices{
    error: string;
    valueArrive: Subject<any>=new Subject<any>();
    constructor(private storage: Storage){}
    
    onValueArrived():Observable<any>{
        return this.valueArrive.asObservable();
    }
    setObject(key: string, value: any){
        try {
            this.error=null;
            this.storage.set(key, JSON.stringify(value));
            return true;
        } catch (error) {
            this.error=error;
            return false;
        }
    }
    async prepareGetObject(key: string) {
        this.valueArrive=new Subject<any>();
        let ms=null;
        try {
            const result = await this.storage.get(key);
            if (result != null) {
                ms=JSON.parse(result);
            }
        }catch (reason) {
            this.error=reason;
            console.log('error from storage services');
            console.log(this.error);
        }
        this.valueArrive.next(ms);
    }
 }