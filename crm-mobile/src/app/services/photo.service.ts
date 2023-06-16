import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
//import { Filesystem, Directory } from '@capacitor/filesystem';
//import { Preferences } from '@capacitor/preferences';

import { Observable, Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  urlPhoto: string;
  
  getPhoto(data): string {
    return 'data:image/png;base64,' + data;
  }
  photoData:any;
  private _photoTaked: Subject<any>=new Subject<any>();
  constructor() { }


  public async takePhoto(){
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: true,
      resultType: CameraResultType.Base64
    });
  
    var data = image.base64String;
    if(data){
      console.log(data);
      this._photoTaked.next(data);
    }
  };

  onPhotoTaked():Observable<any>{
    return this._photoTaked.asObservable();
  }
}
