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
  bodegas: any[]=[];
  errorCant: string=null;
  errorBodegaDestino: string=null;
  errorUbicacionDestino: string=null;
  ubicacionSeleccionada: any=null;
  ubicacionesYDetArticulo: any={};
  bodegasDestino: any[]=[];
  catalogUbicaciones: any[]=[];
  constructor(ac: AlertController, public bodegaService: BodegaServices, public catalogService: CatalogServices) {
    super(ac);
    this.setCatalogos();
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='bodegasConUbicaciones'){
        this.setCatalogoBodega();
        console.log("Actualizado Bodegas");
      }
      if(catalogName=='ubicaciones'){
        this.setCatalogoUbicaciones();
        if(this.ms && this.ms.LoteArticulo)
          this.getUbicacionesYDetArticuloPorLote(this.ms.LoteArticulo);
        console.log("Actualizado Ubicaciones");
      }
    });
   }

  ngOnInit() {
  }
  setCatalogos(){
    this.setCatalogoBodega();
    this.setCatalogoUbicaciones();
  }
  setCatalogoBodega(){
    this.bodegasDestino=[];
    let me=this.catalogService.getCatalogByName('bodegasConUbicaciones');
    if(me && me.Error){
      this.show('Error: catalogo bodegas '+me.Error);
    }else{
      this.bodegasDestino=me.Bodegas;
      me.Bodegas.forEach(bodega=>{
        this.bodegas.push({
          "name": bodega
        });
      });
    }
  }
  setCatalogoUbicaciones(){
    this.catalogUbicaciones=[];
    let me=this.catalogService.getCatalogByName('ubicaciones');
    if(me && me.Error){
      this.show('Error: catalogo bodegas '+me.Error);
    }else{
      this.catalogUbicaciones=me.Ubicaciones;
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
      this.errorCant="La Cantidad debe ser mayor 0";
    if(this.ubicacionSeleccionada && cant > this.ubicacionSeleccionada.Cantidad){
      this.errorCant="La Cantidad no puede mayor a la existente ("+this.ubicacionSeleccionada.Cantidad+") en la ubicación seleccionada";
    }
  }
  ubicacionDestinoChange(e){
    if(e && e.detail){
      const me=e.detail.value;
      if(StringUtils.contains(me, ConfigUtils.urlConsultaUbicacion)){
        this.ms.UbicacionDestino=StringUtils.replace(me, ConfigUtils.urlConsultaUbicacion,'');
      }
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
    if(this.errorCant){
      console.log('cantidad');
      ms= false;
    }
    if(this.ms && !this.ms.BodegaDestino){
      this.errorBodegaDestino="La Bodega destino es requerida";
      console.log('bodega');
      ms= false;
    }
    if(!this.validarUbicacion()){
      console.log('ubicacion');
      ms= false;
    }
    if(!ms)
      this.show("Existen campos por validar!!");
    return ms;
  }
  validarUbicacion(){
    if(this.ms && !this.ms.UbicacionDestino){
      this.errorUbicacionDestino="La ubicación destino es requerida";
      return false;
    }
    if(!this.existeUbicacion(this.ms.UbicacionDestino)){
      this.errorUbicacionDestino="La ubicación registrada no existe en SAP";
      return false;
    }
    return true;
  }
  existeUbicacion(ubicacion){
    if(!this.ms.BodegaDestino)
      return false;
    ubicacion = this.ms.BodegaDestino+'-'+ubicacion;
    for(let item of this.catalogUbicaciones){
      if(item==ubicacion)
        return true;
    }
    //TODO: validar contra el catálogo de ubicaciones
    return false;
  }
}
