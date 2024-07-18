import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class PrintServices{
  private doPrint: Subject<string>=new Subject<string>();

  onPrint():Observable<string>{
    return this.doPrint.asObservable();
  }
  constructor(public route: Router){}

  print(html){
    this.route.navigateByUrl('printer'); //nombre de la pagina en donde se imprime
    this.doPrint.next(html);
  }
}


