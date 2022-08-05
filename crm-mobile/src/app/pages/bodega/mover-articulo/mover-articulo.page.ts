import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-mover-articulo',
  templateUrl: './mover-articulo.page.html',
  styleUrls: ['./mover-articulo.page.scss'],
})
export class MoverArticuloPage extends BasePage implements OnInit {
  ms: any={};
  ubicacionesYDetArticulo: any={};
  constructor(ac: AlertController, public bodegaService: BodegaServices) {
    super(ac);
   }

  ngOnInit() {
  }
  loteArticuloChange(e){
    if(e && e.detail){
      const me=e.detail.value;
       //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
      if(StringUtils.contains(me, ConfigUtils.urlConsultaLoteArticulo)){
        this.ms.LoteArticulo=StringUtils.replace(me, ConfigUtils.urlConsultaLoteArticulo,'');
        this.getUbicacionesYDetArticuloPorLote(this.ms.LoteArticulo);
      }
    }
    console.log(this.ms);
  }
  getUbicacionesYDetArticuloPorLote(lote){
    this.bodegaService.getUbicacionesYDetArticuloPorLote(lote).subscribe(me=>{
      console.log(me);
      this.ubicacionesYDetArticulo=me;
      if(me.Error){
        this.show(me.Error);
      }
    });
  }
}
