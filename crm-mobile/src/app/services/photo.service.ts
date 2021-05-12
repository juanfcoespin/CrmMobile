import { Injectable } from '@angular/core';
import { Plugins, CameraResultType, Capacitor, FilesystemDirectory, 
  CameraPhoto, CameraSource, CameraOptions } from '@capacitor/core';
import { Observable, Subject } from 'rxjs';

const { Camera, Filesystem, Storage } = Plugins;

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  urlPhoto: string;
  photo: any;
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
    this.urlPhoto=capturedPhoto.webPath;
    this.photoData=capturedPhoto.base64String;
    this._photoTaked.next(this.photoData);
    this.photo='data:image/jpeg;base64,' + this.photoData;
  }
  onPhotoTaked():Observable<any>{
    return this._photoTaked.asObservable();
}
}
