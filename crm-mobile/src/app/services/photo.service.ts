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

  public async takePhoto() {


    // Take a photo
    const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Base64,
      source: CameraSource.Camera,
      quality: 100
    });
    
    /*const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Base64, 
      source: CameraSource.Camera, 
      quality: 25 
    });*/
    console.log(capturedPhoto);
    this.urlPhoto=capturedPhoto.webPath;
    this.photoData=capturedPhoto.base64String;
    this._photoTaked.next(this.photoData);
  }
  onPhotoTaked():Observable<any>{
    return this._photoTaked.asObservable();
  }
}
