import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-read-qr',
  templateUrl: './read-qr.component.html',
  styleUrls: ['./read-qr.component.scss'],
})
export class ReadQRComponent implements OnInit {
  @Input()
  valor:string;

  @Input()
  label:string;

  @Input()
  tipo:string; //lote o ubicacion

  @Output() valorChange = new EventEmitter();
  @Output() valorClear = new EventEmitter();

  bodegas: any[]=[];
  
  @Input()
  bodegaSeleccionada:any;
  
  bodegaSeleccionadaAnt:any;

  constructor(private catalogService:CatalogServices) { }

  ngOnInit() {
    if(this.tipo=='ubicacion')
      this.setCatalogoBodega();
  }
  setCatalogoBodega(){
    let me=this.catalogService.getCatalogByName('bodegasConUbicaciones');
    if(me && me.Error){
      console.log('Error: catalogo bodegas '+me.Error);
    }else{
      me.Bodegas.forEach(bodega=>{
        this.bodegas.push({
          "name": bodega
        });
      });
    }
  }
  loteArticuloChange(e){
    if(e && e.detail){
      const me=e.detail.value;
       //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
      let tokenBusqueda=null;
      switch(this.tipo){
        case 'lote':
          tokenBusqueda=ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo');
          break;
        case 'ubicacion':
          tokenBusqueda=ConfigUtils.getUrlFromEndPointName('urlConsultaUbicacion');
          break;
      }
      if(tokenBusqueda && StringUtils.contains(me, tokenBusqueda)){
        this.valor = me.replace(tokenBusqueda,'');
        if(this.tipo=='ubicacion' && this.bodegaSeleccionada){
          this.valor=this.bodegaSeleccionada.name+'-'+this.valor;
          this.bodegaSeleccionadaAnt=this.bodegaSeleccionada;
        }
        this.valorChange.emit(this.valor);
      }
    }
  }
  clearLote(){
    this.valor=null;
    this.valorClear.emit();
  }
  onBodegaChange(bodega){
    if(this.valor){
      const tmp=this.valor;
      this.valor=tmp.replace(this.bodegaSeleccionadaAnt.name,bodega.name);
      this.bodegaSeleccionadaAnt=bodega;
    }
  }

}
