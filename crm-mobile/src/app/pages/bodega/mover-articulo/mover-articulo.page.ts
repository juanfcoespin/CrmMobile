import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mover-articulo',
  templateUrl: './mover-articulo.page.html',
  styleUrls: ['./mover-articulo.page.scss'],
})
export class MoverArticuloPage implements OnInit {
  ms: any={};
  constructor() { }

  ngOnInit() {
  }
  loteArticuloChange(e){
    if(e && e.detail){
      const me=e.detail.value;
    }
    
  }

}
