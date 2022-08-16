
import { Injectable } from '@angular/core';
import { LocationAccuracy } from '@awesome-cordova-plugins/location-accuracy/ngx';

@Injectable()
export class LocationServices {
    
    constructor(private locationAccuracy: LocationAccuracy){}
    
    async enableLocation(){
        try{
            const cantRequest= await this.locationAccuracy.canRequest();
            if(cantRequest){
                await this.locationAccuracy.request(this.locationAccuracy.REQUEST_PRIORITY_HIGH_ACCURACY);
                return true;
            }
        }catch(e){
            console.log(e);
        }
        return false;
    }
    getCurrentLocation(){
        //return Geolocation.requestPermission().
    }
}
