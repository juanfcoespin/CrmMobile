import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { listeners } from 'process';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { UserServices } from 'src/app/services/userServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { threadId } from 'worker_threads';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-mover-articulo',
  templateUrl: './mover-articulo.page.html',
  styleUrls: ['./mover-articulo.page.scss'],
})

export class MoverArticuloPage extends BasePage implements OnInit {
  @ViewChild("qrArticulo") input: ElementRef;
  ms: any={};
  cargando: boolean=false;
  bodegas: any[]=[];
  errorCant: string=null;
  errorBodegaDestino: string=null;
  
  ubicacionCantidadDesde: any=null;
  ubicacionesYDetArticulo: any={};
  bodegasDestino: any[]=[];
  
  transfiriendo:boolean=false;
  currentUbicacionCantidadHasta:any={};
  editingUbicacionCantidadHasta:boolean=false;
  constructor(ac: AlertController, 
    public bodegaService: BodegaServices, 
    public catalogService: CatalogServices, 
    public userService:UserServices) {
    super(ac);
    
    
   }

  ngOnInit() {
    
  }
 
  loteArticuloChange(lote){
    this.getUbicacionesYDetArticuloPorLote(lote);
  }
  getUbicacionesYDetArticuloPorLote(lote){
    this.cargando=true;
    this.bodegaService.getUbicacionesYDetArticuloPorLote(lote).subscribe(me=>{
      console.log(me);
      if(me.Error){
        this.show(me.Error);
      }else{
        this.ubicacionesYDetArticulo=me;
        this.ms.CodArticulo=this.ubicacionesYDetArticulo.CodArticulo;
      }
      this.cargando=false;
    });
  }
  guardarUbicacionCantidadHasta(rqr){
    if(this.ms && this.validCurrentUbicacionCantHasta()){

      if(!this.ms.UbicacionesCantidadHasta){
        this.ms.UbicacionesCantidadHasta=[];
      }
      const uch=ObjectUtils.getObjectCopy(this.currentUbicacionCantidadHasta);
      if(!uch.key){//nuevo
        uch.key=StringUtils.getUnicKey();
        this.ms.UbicacionesCantidadHasta.push(uch);
      }else{//actualizar
        var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==uch.key);
        this.ms.UbicacionesCantidadHasta[index]=uch;
      }
      this.cancelEditUbicacionCantHasta(rqr);
    }
  }
  cancelEditUbicacionCantHasta(rqr){
    this.errorBodegaDestino=null;
    this.errorCant=null;
    this.currentUbicacionCantidadHasta={};
    this.editingUbicacionCantidadHasta=false;
    rqr.clearQr();
  }
  validCurrentUbicacionCantHasta(){
    this.errorBodegaDestino=null;
    this.errorCant=null;
    if(!this.validarUbicacion()){
      return false;
    }
    if(!this.validarCantidad(this.currentUbicacionCantidadHasta.Cantidad))
      return false;
    
    return true;
  }
  validarUbicacion(){
    const ubicacionHasta=this.currentUbicacionCantidadHasta.Ubicacion;
    if(this.ubicacionCantidadDesde.Ubicacion == ubicacionHasta){
      this.show("La ubicación destino no puede ser igual a la de origen!!");
      return false;
    }
    return true;
  }
  editUbicacionCantidadHasta(key){
    var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==key);
    this.currentUbicacionCantidadHasta=ObjectUtils.getObjectCopy(this.ms.UbicacionesCantidadHasta[index]);
    console.log(this.currentUbicacionCantidadHasta);
    this.editingUbicacionCantidadHasta=true;
  }
  deleteUbicacionCantidadHasta(key){
    console.log(key)
    var index=this.ms.UbicacionesCantidadHasta.findIndex(p=>p.key==key);
    console.log(index);
    this.ms.UbicacionesCantidadHasta.splice(index,1);
  }
  validarCantidad(cant){
    if(!cant || cant<=0){
      this.errorCant="La Cantidad debe ser mayor 0";
      return false
    }
    const cantEnOtrasUbicaciones = this.getCantEnOtrasUbicaciones();
    if(this.ubicacionCantidadDesde && (cant+cantEnOtrasUbicaciones) > this.ubicacionCantidadDesde.Cantidad){
      this.errorCant="La suma de las Cantidades no puede mayor de la ubicación seleccionada ("+this.ubicacionCantidadDesde.Cantidad+")";
      return false;
    }
    return true;
  }
  getCantEnOtrasUbicaciones(){
    var ms=0;
    if(this.ms && this.ms.UbicacionesCantidadHasta && this.currentUbicacionCantidadHasta){
      this.ms.UbicacionesCantidadHasta.forEach(uch=>{
        if(uch.key!=this.currentUbicacionCantidadHasta.key)
         ms+=uch.Cantidad;
      });
    }
    return ms;
  }
  valid(){
    if(!this.ms.Lote){
      this.show("Lote Requerido!!");
      return false;
    }
    if(!this.ms.CodArticulo){
      this.show("Artículo Requerido!!");
      return false;
    }
    if(!this.ms.CodBodegaDesde){
      this.show("Bodega de origen Requerida!!");
      return false;
    } 
    if(!this.ms.UbicacionDesde){
      this.show("Ubicacion de origen Requerida!!");
      return false;
    }
    /*if(!this.ms.UbicacionesCantidadHasta || this.ms.UbicacionesCantidadHasta.length==0){
      this.show("Debe registrar la(s) ubicacion(es) de destino!!");
      return false;
    }*/
    return true;
  }
  ubicacionCantDesdeChange(e){
    const uc=e.detail.value;
    const matriz=uc.Ubicacion.split('-');
    if(matriz)
      this.ms.CodBodegaDesde=matriz[0];
    this.ms.UbicacionDesde=uc.Ubicacion;
  }
  clearLote(){
    console.log('clear');
    this.ubicacionesYDetArticulo={};
    this.ubicacionCantidadDesde={};
  }
  onUbicacionDestinoChange(ubicacion){
    //extraigo el código de la bodega
    if(!ubicacion)
      return;
    let matriz=ubicacion.split('-')
    if(matriz.length>0)
      this.ms.CodBodegaHasta=matriz[0];
  }
  transferir(){
    if(!this.valid()){
      return;
    }
    this.ms.Responsable=this.userService.currentUser.Nombre;
    this.transfiriendo=true;
    console.log(this.ms);
    /*this.bodegaService.transferirEntreUbicaciones(this.ms).subscribe(me=>{
      this.transfiriendo=false;
      if(me){ 
        if(me.Error){
          this.show("Error: "+me.Error);
        }else{
          const msg="Transferencia Exitosa ver en SAP registro TS Num: "+me.DocNum;
          this.show(msg);
          this.userService.log(msg);
          this.ms={};
          this.ubicacionCantidadDesde={};
          this.ubicacionesYDetArticulo={};
        }
      }else{
        this.show("ups... algo salió mal");
      }
    },error=>{
      this.transfiriendo=false;
      if(error)
        this.show(error.message);
      else{
        this.show("Error relacionado con la red o el servicio de TS");
      }
    });*/
  }
}
