import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-escoger-tipo-em',
  templateUrl: './escoger-tipo-em.page.html',
  styleUrls: ['./escoger-tipo-em.page.scss'],
})
export class EscogerTipoEMPage implements OnInit {

  tipoEm:string;

  constructor(private route: Router) { }

  ngOnInit() {
  }
  ir(){
    let path=null;
    switch(this.tipoEm){
      case 'pedidoCompra':
        path='tabs/emCompra';
        break;
      case 'facturaReservaCompra':
        path='tabs/emFRCompra';
        break;
    }
    console.log(this.tipoEm);
    if(path)
      this.route.navigateByUrl(path);
  }

}
