import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable()
export class PedidoServices{
  static cachePedido:any={};
  static nuevoPedido:boolean=false;
  constructor(){}
}




