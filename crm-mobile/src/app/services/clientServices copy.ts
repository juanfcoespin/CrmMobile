import { Network } from '@ionic-native/network/ngx';
import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NetworkServices } from './networkServices';
import { StorageServices } from './storageService';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Injectable()
export class ClientServicesBack{
    private urlWs: string;
    private online: boolean;
    private idVendedor: string='24';
    private clientsArrived: Subject<any>;
    private imposibleObtainClients: Subject<any>;
    private imposibleObtainClientsSended: boolean;
    private clients:any =null;
    private busy:boolean;
    constructor(private http: HttpClient, private ns: NetworkServices, private storage: StorageServices){
        this.urlWs='http://services.jbp.com.ec/api/socioNegocio/';
        ns.onNetworkChange().subscribe(online=>{
            this.online=online;
            if(!this.clients && !this.busy)
                this.setClients();
        });
        this.clientsArrived=new Subject<any>();
        this.imposibleObtainClients=new Subject<any>();
    }
    onClientsArrived():Observable<any>{
        return this.clientsArrived.asObservable();
    }
    onImposibleObtainClients():Observable<any>{
        return this.imposibleObtainClients.asObservable();
    }
    async setClients(){
       this.busy=true;
       let cacheItem = await this.storage.getObject('clients'); 
       if(cacheItem){
        console.log('from cache');
        console.log(cacheItem);
        this.clients=cacheItem.data;
        this.clientsArrived.next(this.clients);
        this.busy=false;
       }else
        this.setClientsFromWs();
    }
    setClientsFromWs(){
        try{
            this.busy=true;
            if(!this.online){
                if(!this.imposibleObtainClientsSended){
                    this.imposibleObtainClients.next();
                    this.imposibleObtainClientsSended=true;
                }
                this.busy=false;
                return;
            }
            let url=this.urlWs+'/getByCodVendedor/'+this.idVendedor;   
            this.http.get<any>(url).subscribe(clients=>{
                this.clients=clients;
                console.log('from ws');
                console.log(this.clients);
                let cacheItem:any ={};
                cacheItem.data=this.clients;
                cacheItem.date=new Date();
                this.storage.setObject('clients',cacheItem);
                this.clientsArrived.next(this.clients);
            });
        }catch(error){
            console.log(error);
        }
        this.busy=false;
    }
}