import { Component } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { PickingServices } from 'src/app/services/pickingServices';

@Component({
  selector: 'app-picking-lote',
  templateUrl: './picking-lote.component.html',
  styleUrls: ['./picking-lote.component.scss'],
})
export class PickingLoteComponent extends BasePage{
  cantidad: number;
  seleccionandoBulto: boolean=false;
  current:any;
  bodegas: any[]=[];
  //bodegaDestino:any={name:'PROD2'}
  bodegaOrigen:any={};
  bodegaDestino:any={};
  constructor(ac:AlertController,private modalCtrl: ModalController, private bodegaService:BodegaServices) { 
    super(ac);
    this.current=PickingServices.currentComponent;
    this.current.cantidadEnviada=0.0;
    //this.setCantidadEnviada();
    console.log(this.current);
    if(this.current){
      if(this.current.BodegaOrigen){
        this.bodegaOrigen={name: this.current.BodegaOrigen};
        
      }
      if(this.current.BodegaOrigen=='MAT1' && this.esFranccionable())
        this.bodegaDestino={name: 'PSJ1'};
      else{
        if(this.current.BodegaDestino)
          this.bodegaDestino={name: this.current.BodegaDestino};
      }
    }
    this.bodegas=bodegaService.getListadoBodegas();
  }
  esFranccionable(){
    return (this.current.UnidadMedida && this.current.UnidadMedida.toLowerCase().includes('kg'));
  }
  onBodegaSelected(me){
    if(me && me.name)
      this.current.BodegaDestino=me.name;
  }
  onUbicacionSeleccionadaChange(e){
    console.log(e);
    console.log(this.current);
    this.setCantidadEnviada();
  }
  setCantidadEnviada(){
    if(this.current.Ubicaciones){
      for(let ubicacion of this.current.Ubicaciones){
        if(this.current.ubicacionSeleccionada==ubicacion.Ubicacion)
          this.current.cantidadEnviada=ubicacion.Cantidad;
      };
    }
  }
  cancel() {
    console.log('cancel');
    console.log(this.current);
    this.encerar();
    return this.modalCtrl.dismiss(null, 'cancel');
  }
  encerar(){
    this.bodegaOrigen=null; 
    this.bodegaDestino=null;
    this.current.ubicacionSeleccionada=null;
    this.current.cantidadEnviada=0;
    this.current.loteSeleccionado=null;
    
  }
  confirm() {
    if(this.valid())
      return this.modalCtrl.dismiss(this.current, 'confirm');
  }
  valid(){
    if(!this.ubicacionCorrecta(this.current.ubicacionSeleccionada)){
      this.show("Debe pistolear la ubicación de origen ó el producto no se encuentra en la ubicación seleccionada!!")
      return false;
    }
    if(!this.current.BodegaDestino){
      this.show("Debe indicar la bodega destino!!")
      return false;
    }
    if(this.current.Lote!==this.current.loteSeleccionado){
      this.show("El lote seleccionado no corresponde con lo solicitado")
      return false;
    }
    
    if(!this.current.cantidadEnviada || this.current.cantidadEnviada<this.current.CantidadReservada){
      this.show("La cantidad enviada no puede ser menor a la reservada!!");
      return false;
    }
    if(!this.cantEnUbicacionCorrecta(this.current.ubicacionSeleccionada)){
      this.show('La cantidad a enviar es superior a la que existe en la ubicación!!');
      return false;
    }
    
    return true;
  }
  cantEnUbicacionCorrecta(ubicacion){
    for(let u of this.current.Ubicaciones){
      if(u.Ubicacion==ubicacion){
        if(this.current.cantidadEnviada<=u.Cantidad){
          return true;
        }
      }
    }
    return false;
  }
  ubicacionCorrecta(ubicacion){
    for(let u of this.current.Ubicaciones){
      if(u.Ubicacion==ubicacion)
        return true;
    }
    return false;
  }
}
