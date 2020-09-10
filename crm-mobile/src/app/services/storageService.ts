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
            let obj=JSON.stringify(value);
            this.storage.set(key, obj);
            return true;
        } catch (error) {
            this.error=error;
            return false;
        }
    }
    async removeObject(key: string){
        var resp = await this.storage.remove(key);
        console.log(resp);
    }
    async prepareGetObject(key: string) {
        let ms=null;
        try {
            let result = await this.storage.get(key);
            if (result != null) {
                ms=JSON.parse(result);
            }
            this.valueArrive.next(ms);
        }catch (reason) {
            this.error=reason;
            console.log('error from storage services');
            console.log(this.error);
        }
    }
 }