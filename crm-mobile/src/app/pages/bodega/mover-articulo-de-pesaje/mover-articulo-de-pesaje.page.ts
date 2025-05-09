import { Component, OnInit } from '@angular/core';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import { UserServices } from 'src/app/services/userServices';

@Component({
  selector: 'app-mover-articulo-de-pesaje',
  templateUrl: './mover-articulo-de-pesaje.page.html',
  styleUrls: ['./mover-articulo-de-pesaje.page.scss'],
})
export class MoverArticuloDePesajePage extends BasePage implements OnInit {

  ms: any={};
  bodegas: any[]=[];
  transfiriendo: boolean=false;
  borrarLogServer: boolean=false;
  clientId:string;
  loteSeleccionado:string;
  
  constructor(
    private bodegaService: BodegaServices, public ac: AlertController, public userService: UserServices) { 
    super(ac);
    this.cargarBodegas();
  }

  ngOnInit() {
  }
  onLogClear(){
    this.borrarLogServer=false;
  }
  setClientId(clientId){
    console.log(clientId);
    this.clientId=clientId;
  }
  cargarBodegas(){
    var bodegas = this.bodegaService.getListadoBodegas();
    if(bodegas && bodegas.length>0){
      bodegas=bodegas.filter(b=>b.name.includes('MAT'));
      bodegas.forEach(b=>this.bodegas.push(b.name));
    }
    console.log(bodegas);
  }
  loteArticuloChange(lote){
    this.ms.detalleLote={};
    console.log(lote);
    this.bodegaService.getDetalleLotePesaje(lote).subscribe(me=>{
      console.log(me);
      if(!me)
        this.show("El lote "+lote+" no se encuentra en ninguna bodega de pesaje!!");
      else
          this.ms.detalleLote=me;
    }, error=>{
      if(error && error.message)
        this.show(error.message)
    });
  }
  clearLote(){
    console.log('clear');
    this.ms={};
  }
  transferir(){
    if(!this.valid())
      return;
    this.borrarLogServer=true;
    this.ms.ClientId=this.clientId;
    this.ms.Responsable = this.userService.currentUser.Nombre;
    this.transfiriendo=true;
    this.bodegaService.transferFromPesajeToMat(this.ms).subscribe(me=>{
      console.log(me);
      this.transfiriendo=false;
      if(me.Error)
        this.show(me.Error);
      else{
        if(me.Id>0){
          var msg="Transferencia Exitosa Id SAP: "+me.Id;
          this.show(msg);
        }
      }
    },error=>{
      this.transfiriendo=false;
      console.log(error);
      if(error && error.message)
        this.show(error.message);
    });
    console.log(this.ms);
  }
  valid(){
    if(!this.ms){
      this.show('No se han seleccionado los datos requeridos!!');
      return false;
    }
    if(!this.ms.detalleLote){
      this.show('De seleccionar el Lote a moverse!!');
      return false;
    }
    if(!this.ms.codBodegaDestino){
      this.show('Debe seleccionar la bodega destino!!');
      return false;
    }
    return true;
  }

}
