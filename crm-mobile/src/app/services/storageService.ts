import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';

@Injectable()
export class StorageServices{
    error: string;
    constructor(private storage: Storage){
        
    }
    set(key: string, value: any){
        try {
            this.error=null;
            this.storage.set(key, value);
            return true;
        } catch (error) {
            this.error=error;
            return false;
        }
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
    async get(key: string): Promise<any> {
        try {
            const result = await this.storage.get(key);
            if (result != null) {
                return result;
        }
        return null;
        } catch (reason) {
            this.error=reason;
            return null;
        }
    }
    async getObject(key: string): Promise<any> {
        try {
            const result = await this.storage.get(key);
            if (result != null) {
                return JSON.parse(result);
            }
            return null;
        }catch (reason) {
            this.error=reason;
            console.log('error from storage services');
            console.log(this.error);
            return null;
        }
    }
 }