import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tipo-em',
  templateUrl: './tipo-em.page.html',
  styleUrls: ['./tipo-em.page.scss'],
})
export class TipoEMPage implements OnInit {
  tipoEm: any;
  constructor(private route: Router) { }

  ngOnInit() {
  }

  ir(){
    let path=null;
    switch(this.tipoEm){
      case 'porProveedor':
        path='tabs/listadoEmPorProveedor';
        break;
      case 'porArticulo':
        path='tabs/listadoEmPorArticulo';
        break;
    }
    console.log(this.tipoEm);
    if(path)
      this.route.navigateByUrl(path);
  }

}
