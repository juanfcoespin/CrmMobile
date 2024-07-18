import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { StorageServices } from './storageService';
import { BodegaServices } from './bodegaServices';

@Injectable()
export class ConfigServices{
  public static localConfig:any={};
  private setBodegaConfig: Subject<any>=new Subject<any>();
  onBodegaConfigSetted():Observable<any>{
    return this.setBodegaConfig.asObservable();
  }
  constructor(private storageService:StorageServices){}
  public setBodegaConf(localConfig, ancho:number, alto:number, left:number, top:number){
    if(!localConfig)
      localConfig={};
    localConfig.bodega={};
    localConfig.bodega.ancho=ancho;
    localConfig.bodega.alto=alto;
    localConfig.bodega.left=left;
    localConfig.bodega.top=top;
    let call=this.storageService.onObjSetted().subscribe(()=>{
      call.unsubscribe();
      this.setBodegaConfig.next(localConfig);
      ConfigServices.localConfig=localConfig;
    });
    this.storageService.setObject('localConfig',localConfig);
  }
}


