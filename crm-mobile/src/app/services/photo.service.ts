import { Injectable } from '@angular/core';
import { CameraResultType, CameraSource } from '@capacitor/camera';
//import { Plugins, CameraResultType, Capacitor, FilesystemDirectory,   CameraPhoto, CameraSource, CameraOptions } from '@capacitor/core';
import { Plugins} from '@capacitor/core';
import { Observable, Subject } from 'rxjs';

const { Camera, Filesystem, Storage } = Plugins;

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
      quality: 25 
    });
    this.urlPhoto=capturedPhoto.webPath;
    this.photoData=capturedPhoto.base64String;
    this._photoTaked.next(this.photoData);
  }
  onPhotoTaked():Observable<any>{
    return this._photoTaked.asObservable();
  }
}
