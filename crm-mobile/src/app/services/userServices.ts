import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { ConfigUtils } from '../utils/configUtils';

@Injectable()
export class UserServices {

    private changeUser: Subject<any>=new Subject<any>();
    pin: number;
    currentUser: any;
    public static logMe:any={};
    public static moduloAutorizado:string;
    public static codBodegaPorDefecto:string;
    private moduloAutorizadoSubject: Subject<string>=new Subject<string>();
    constructor(public http: HttpClient){}
    static bodegaPorDefectoMAT() {
        if(!UserServices.codBodegaPorDefecto || !UserServices.codBodegaPorDefecto.toLowerCase().includes('mat'))
            return 'El usuario no tiene asignada bodega de materia prima por defecto!!. No se puede continuar con la transacción';
        return 'ok';
    }
    onChangeUser():Observable<any>{
        return this.changeUser.asObservable();
    }
    setNewUser(user){
        this.changeUser.next(user);
    }
    onModuloAutorizado():Observable<string>{
        return this.moduloAutorizadoSubject.asObservable();
    }
    setModuloAutorizado(modulo){
        UserServices.moduloAutorizado = modulo;
        this.moduloAutorizadoSubject.next(modulo);
    }

    getCodBodegaPorDefecto(){
        if(this.currentUser.GruposDirectorioActivo && this.currentUser.GruposDirectorioActivo.length>0){
            if(this.currentUser.GruposDirectorioActivo.includes('PlantaPifo') && this.currentUser.GruposDirectorioActivo.includes('Bodega'))
                return 'MAT1';
            if(this.currentUser.GruposDirectorioActivo.includes('PlantaPifo') && this.currentUser.GruposDirectorioActivo.includes('ControlCalidad'))
                return 'CC1';
            if(this.currentUser.GruposDirectorioActivo.includes('PlantaPuembo') && this.currentUser.GruposDirectorioActivo.includes('Bodega'))
                return 'MAT2';
            if(this.currentUser.GruposDirectorioActivo.includes('PlantaPuembo') && this.currentUser.GruposDirectorioActivo.includes('ControlCalidad'))
                return 'CC2';
        }
        return null;
    }
    
    esUsuarioPublicoFarmacoVigilancia(){
        if(!this.currentUser)
            return true;
        return false;
    }
    //se registra en el log el usuario logeado con la observacion puesta en UserServices.logMe.Obs
    log(msg:string=null){
        if(UserServices.moduloAutorizado)
            msg='Modulo '+UserServices.moduloAutorizado+': '+msg;
        const url = ConfigUtils.getUrlFromEndPointName('user')+'/log';
        if(this.currentUser){
            UserServices.logMe.userName=this.currentUser.Nombre;
        }
        UserServices.logMe.AppName=ConfigUtils.appName;
        if(msg)
            UserServices.logMe.Obs=msg;
        this.http.post<any>(url,UserServices.logMe).subscribe(resp=>{
               // console.log("Respuesta Log:",resp);
            }, error=>{
                if(error)
                   console.log(error);
            }
        )
    }
}
