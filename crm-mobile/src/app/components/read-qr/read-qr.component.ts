import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-read-qr',
  templateUrl: './read-qr.component.html',
  styleUrls: ['./read-qr.component.scss'],
})
export class ReadQRComponent implements OnInit {
  @Input()
  valor:any;

  @Output() valorChange = new EventEmitter();
  constructor() { }

  ngOnInit() {}
  loteArticuloChange(e){
    if(e && e.detail){
      const me=e.detail.value;
       //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
      console.log(ConfigUtils.urlConsultaLoteArticulo);
      if(StringUtils.contains(me, ConfigUtils.urlConsultaLoteArticulo)){
        console.log(me);
        //this.ms.Lote = StringUtils.replace(me, ConfigUtils.urlConsultaLoteArticulo,'');
        this.valor = me.replace(ConfigUtils.urlConsultaLoteArticulo,'');
        console.log(this.valor);
        this.valorChange.emit(this.valor);
      }
    }
  }

}
