import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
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
  errorCant: string=null;
  errorBodegaDestino: string=null;
  errorUbicacionDestino: string=null;
  ubicacionSeleccionada: any=null;
  ubicacionesYDetArticulo: any={};
  bodegasDestino: any[]=[];
  constructor(ac: AlertController, public bodegaService: BodegaServices, public catalogService: CatalogServices) {
    super(ac);
    this.setCatalogoBodega();
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='bodegasConUbicaciones'){
        this.setCatalogoBodega();
        console.log("Actualizado Bodegas");
      }
    });
   }

  ngOnInit() {
  }
  setCatalogoBodega(){
    this.bodegasDestino=[];
    let me=this.catalogService.getCatalogByName('bodegasConUbicaciones');
    if(me && me.Error){
      this.show('Error: catalogo bodegas '+me.Error);
    }else{
      this.bodegasDestino=me.Bodegas;
    }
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
      if(me.Error){
        this.show(me.Error);
      }else{
        this.ubicacionesYDetArticulo=me;
        this.ms.CodArticulo=me.CodArticulo;
      }
    });
  }
  cantidadChange(e){
    this.errorCant=null;
    const cant=e.detail.value;
    this.validarCantidad(cant);

  }
  validarCantidad(cant){
    if(!cant || cant<=0)
      this.errorCant="La Cantidad debe ser > 0";
    if(this.ubicacionSeleccionada && cant > this.ubicacionSeleccionada.Cantidad){
      this.errorCant="La Cantidad no puede > a la existente ("+this.ubicacionSeleccionada.Cantidad+") en la ubicación seleccionada";
    }
  }
  ubicacionDestinoChange(e){
    if(e && e.detail){
      let ubicacionCorrecta=false;
      const me=e.detail.value;
       //si tiene la url se hace la consulta del servicio web para traer el detalle del QR
      if(StringUtils.contains(me, ConfigUtils.urlConsultaUbicacion)){
        ubicacionCorrecta=true;
        this.ms.UbicacionDestino=StringUtils.replace(me, ConfigUtils.urlConsultaUbicacion,'');
      }else{
        this.errorUbicacionDestino="El valor registrado no es una ubicación correcta";
      }
      if(ubicacionCorrecta)
        this.errorUbicacionDestino=null;
      console.log(ubicacionCorrecta);
    }
  }
  transferir(){
    console.log(this.ms);
    if(!this.valid()){
      return;
    }
  }
  valid(){
    let ms=true;
    this.errorCant=null;
    this.errorUbicacionDestino=null;
    this.errorBodegaDestino=null;
    this.validarCantidad(this.ms.CantMover);
    if(!this.errorCant)
      ms= false;
    if(this.ms && !this.ms.errorUbicacionDestino){
      this.errorUbicacionDestino="La ubicación destino es requerida";
      ms= false;
    }
    if(this.ms && !this.ms.BodegaDestino){
      this.errorBodegaDestino="La Bodega destino es requerida";
      ms= false;
    }
    if(!ms)
      this.show("Existen campos por validar!!");
    return ms;
  }
}
