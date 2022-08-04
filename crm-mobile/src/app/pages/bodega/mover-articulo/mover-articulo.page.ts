import { Component, OnInit } from '@angular/core';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';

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
       //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
      if(StringUtils.contains(me, ConfigUtils.urlConsultaLoteArticulo)){
        console.log("consultar ws");
        this.ms.LoteArticulo=StringUtils.replace(me, ConfigUtils.urlConsultaLoteArticulo,'');
      }
    }
    console.log(this.ms);
  }

}
