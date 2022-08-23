import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { listeners } from 'process';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { UserServices } from 'src/app/services/userServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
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
  ubicacionCantidadDesde: any=null;
  ubicacionesYDetArticulo: any={};
  bodegasDestino: any[]=[];
  catalogUbicaciones: any[]=[];
  transfiriendo:boolean=false;
  currentUbicacionCantidadHasta:any={};
  editingUbicacionCantidadHasta:boolean=false;
  constructor(ac: AlertController, public bodegaService: BodegaServices, 
    public catalogService: CatalogServices, public userService:UserServices) {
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
        this.ms.LoteArticulo = StringUtils.replace(me, ConfigUtils.urlConsultaLoteArticulo,'');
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
      }
    });
  }
  cantidadChange(e){
    this.errorCant=null;
    const cant=e.detail.value;
    this.validarCantidad(cant);

  }
  guardarUbicacionCantidadHasta(){
    if(this.ms && this.validCurrentUbicacionCantHasta()){
      if(!this.ms.UbicacionesCantidadHasta){
        this.ms.UbicacionesCantidadHasta=[];
      }
      const uch=ObjectUtils.getObjectCopy(this.currentUbicacionCantidadHasta);
      console.log(uch); 
      if(!uch.key){//nuevo
        this.currentUbicacionCantidadHasta.key=StringUtils.getUnicKey();
        this.ms.UbicacionesCantidadHasta.push(uch);
      }else{//actualizar
        var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==uch.key);
        this.ms.UbicacionesCantidadHasta[index]=uch;
      }
      console.log(this.ms);
      this.currentUbicacionCantidadHasta={};
      this.editingUbicacionCantidadHasta=false;
    }
  }
  validCurrentUbicacionCantHasta(){
    return true;
  }
  editUbicacionCantidadHasta(key){
    var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==key);
    this.currentUbicacionCantidadHasta=this.ms.UbicacionesCantidadHasta[index];
    this.editingUbicacionCantidadHasta=true;
  }
  validarCantidad(cant){
    if(!cant || cant<=0)
      this.errorCant="La Cantidad debe ser mayor 0";
    if(this.ubicacionCantidadDesde && cant > this.ubicacionCantidadDesde.Cantidad){
      this.errorCant="La Cantidad no puede mayor a la existente ("+this.ubicacionCantidadDesde.Cantidad+") en la ubicación seleccionada";
    }
  }
  ubicacionDestinoChange(e){
    if(e && e.detail){
      const me=e.detail.value;
      if(StringUtils.contains(me, ConfigUtils.urlConsultaUbicacion)){
        this.currentUbicacionCantidadHasta.Ubicacion=StringUtils.replace(me, ConfigUtils.urlConsultaUbicacion,'');
        this.currentUbicacionCantidadHasta.Ubicacion=this.ms.CodBodegaHasta+"-"+this.currentUbicacionCantidadHasta.Ubicacion;
      }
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
    if(this.ms && !this.ms.CodBodegaHasta){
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
    if(this.ms && !this.ms.UbicacionHasta){
      this.errorUbicacionDestino="La ubicación destino es requerida";
      return false;
    }
    if(!this.existeUbicacion(this.ms.UbicacionHasta)){
      this.errorUbicacionDestino="La ubicación registrada no existe en SAP";
      return false;
    }
    if(this.ubicacionCantidadDesde){
      if(this.ubicacionCantidadDesde.Ubicacion == this.ms.UbicacionHasta){
        this.errorUbicacionDestino="La ubicación destino no puede ser igual a la de origen!!";
        return false;
      }
      
    }
    
    return true;
  }
  existeUbicacion(ubicacion){
    for(let item of this.catalogUbicaciones){
      if(item==ubicacion)
        return true;
    }
    //TODO: validar contra el catálogo de ubicaciones
    return false;
  }
  ubicacionCantDesdeChange(e){
    const uc=e.detail.value;
    const matriz=uc.Ubicacion.split('-');
    if(matriz)
      this.ms.CodBodegaDesde=matriz[0];
    this.ms.UbicacionDesde=uc.Ubicacion;
  }
  deleteLote(){
    console.log("delete lote");
    this.ms={};
    this.ubicacionesYDetArticulo={};
  }
  transferir(){
    console.log(this.ms);
    if(!this.valid()){
      return;
    }
    let ms2=this.translateToServer(this.ms);
    
    console.log(ms2);
    this.transfiriendo=true;
    this.bodegaService.transferirEntreUbicaciones(ms2).subscribe(me=>{
      this.transfiriendo=false;
      if(me){ 
        if(me.Error){
          this.show("Error: "+me.Error);
        }else{
          this.show("Transferencia Exitosa ver en SAP registro TS Num: "+me.DocNum);
          this.ms={};
          this.ubicacionCantidadDesde={};
        }
      }else{
        this.show("ups... algo salió mal");
      }
    });
  }
  translateToServer(me){
    let ms:any={};
    ms.CodBodegaDesde=me.CodBodegaDesde;
    ms.CodBodegaHasta=me.CodBodegaHasta;
    ms.UbicacionHasta=me.UbicacionHasta;
    ms.Responsable=this.userService.currentUser.Nombre;
    ms.Lineas=[];
    let linea:any={};
    linea.CodArticulo=this.ubicacionesYDetArticulo.CodArticulo;
    linea.Lotes=[];
    let lote:any={};
    lote.Lote=me.LoteArticulo;
    lote.UbicacionesCantidadDesde=[];
    let ucd:any={};
    ucd.Ubicacion=me.UbicacionDesde;
    ucd.Cantidad=me.CantMover;
    lote.UbicacionesCantidadDesde.push(ucd);
    linea.Lotes.push(lote);
    ms.Lineas.push(linea);
    return ms;
  }
  
}
