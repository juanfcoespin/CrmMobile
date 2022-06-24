import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { link } from 'fs';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-registro-em',
  templateUrl: './registro-em.page.html',
  styleUrls: ['./registro-em.page.scss'],
})
export class RegistroEMPage extends BasePage implements OnInit {
  pedido: any;
  asignacionLote:any;
  editingAL: boolean=false;
  errorLoteFabricante: string;
  errorFechaFab: string;
  errorFechaVen: string;
  errorCantidad: string;
  constructor(ac: AlertController, private headerService: HeaderServices) {
    super(ac);
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/registroEm'){
        this.iniciarPedido();
      }
    }); 
    this.iniciarPedido();
  }
  iniciarPedido(){
    this.pedido=BodegaServices.currentPedido;
    this.pedido.Lineas.forEach(l => {
      l.id=StringUtils.getUnicKey();
      //se inicializan los lotes
      l.AsignacionesLote=[];
    });
    this.iniciarAsignacionLote();
  }
  iniciarAsignacionLote(){
    this.asignacionLote={
      "Fabricante": this.pedido.proveedor
    };
  }
  ngOnInit() {}
  registrarEnSap(){
    console.log(this.pedido);
  }
  guardarAsignacionLote(id){
    if(!this.asignacionLoteValida()){
      this.show("Por favor corriga los errores de registro antes de agregar!!");
      return;
    }
    this.pedido.Lineas.forEach(l=>{
      if(l.id==id){ // si corresponde al articulo a editarse
        let esNuevo=false;
        if(!this.asignacionLote.id){
          esNuevo=true;
          this.asignacionLote.id=StringUtils.getUnicKey();
        }
        let obj=ObjectUtils.getObjectCopy(this.asignacionLote);
        l.CantidadPendiente-=obj.Cantidad;
        if(esNuevo)        
          l.AsignacionesLote.push(obj);
        else{
          l.AsignacionesLote.forEach(al=>{
            if(al.id==obj.id){
              al=obj;
              this.editingAL=false;
            }
          });
        }
        this.iniciarAsignacionLote();
      }
    });
    console.log(this.pedido);
  }
 
  cancelar(){
    this.editingAL=false;
    this.iniciarAsignacionLote();
  }
  editAsignacionLote(linea, idAsignacionLote){
    this.editingAL=true;
    this.pedido.Lineas.forEach(l => {
     l.AsignacionesLote.forEach(al => {
       if(al.id==idAsignacionLote){
        this.asignacionLote=al;
        linea.CantidadPendiente+=al.Cantidad;
       }
     });
    });
  }
  deleteAsignacionLote(linea, idAsignacionLote){
    console.log(idAsignacionLote);
    console.log(linea);
    if(linea && linea.AsignacionesLote && linea.AsignacionesLote.length>0){
      const index=linea.AsignacionesLote.findIndex(al=>al.id==idAsignacionLote)
      console.log(index);
      const al=linea.AsignacionesLote[index];
      console.log(al);
      linea.AsignacionesLote.splice(index,1);
      linea.CantidadPendiente+=al.Cantidad;
      this.iniciarAsignacionLote();
    }
  }
  loteFabChange(e){
    this.errorLoteFabricante=null;
  }
  cantidadChange(e, linea){
    this.errorCantidad=null;
    const cantidad=e.detail.value;
    if(cantidad>linea.CantidadPendiente){
      this.errorCantidad="* La cantidad a ingresar no puede ser mayor que la pendiente";
    }
  }
  fechaFabChange(e){
    this.errorFechaFab=null;
    const hoy=this.getHoy();
    if(e.date>hoy){
      this.errorFechaFab="* La Fecha de fabricación no puede ser mayor a hoy";
    }
  }
  fechaVenChange(e){
    this.errorFechaVen=null;
    console.log(this.asignacionLote.FechaFabricacion);
    console.log(e);
    if(this.asignacionLote.FechaFabricacion>e.dateValue){
      this.errorFechaVen = "* La Fecha de Vencimiento debe ser mayor a la de Fabricación";
    }
  }
  datosEnCamposRequeridos(){
    if(!this.asignacionLote.LoteFabricante){
      this.errorLoteFabricante="* El Lote del Farbricante es requerido"
      return false;
    }
    if(!this.asignacionLote.Cantidad){
      this.errorCantidad="* La Cantidad es requerida"
      return false;
    }
    if(!this.asignacionLote.FechaFabricacion){
      this.errorFechaFab="* La Fecha de Fabricación es requerida"
      return false;
    }
    if(!this.asignacionLote.FechaVencimiento){
      this.errorFechaVen="* La Fecha de Vencimiento es requerida"
      return false;
    }
    return true;
  }
  asignacionLoteValida(){
    if(!this.datosEnCamposRequeridos())
      return false;
    if(this.errorCantidad)
      return false;  
    if(this.errorFechaFab)
      return false;
    if(this.errorFechaVen)
      return false;
    return true;    
  }
  getHoy(){
    var hoy=new Date();
    hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
    return hoy;
  }
}
