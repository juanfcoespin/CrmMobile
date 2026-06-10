import { Component, OnInit } from '@angular/core';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import { UserServices } from 'src/app/services/userServices';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-mover-articulo-de-pesaje',
  templateUrl: './mover-articulo-de-pesaje.page.html',
  styleUrls: ['./mover-articulo-de-pesaje.page.scss'],
})
export class MoverArticuloDePesajePage extends BasePage implements OnInit {

  ms: any={};
  transfiriendo: boolean=false;
  borrarLogServer: boolean=false;
  clientId:string;
  loteSeleccionado:string;
  cargandoInfoLote: boolean=false;
  
  constructor(
    private bodegaService: BodegaServices, public ac: AlertController,
    public userService: UserServices, private headerService:HeaderServices) { 
    super(ac);
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/sacarDePesaje'){
        this.borrarLogServer=true;      
      }
    });
  }
  ngOnInit() {
    console.log(this.userService.currentUser);
    console.log(UserServices.codBodegaPorDefecto);
  }
  setClientId(clientId){
    this.clientId=clientId;
  }
  onClearServeNotification(){
    //requerido para que funcione la lógica de encerado
    this.borrarLogServer=false;
  }
  loteArticuloChange(lote){
    console.log(UserServices.codBodegaPorDefecto);
    if(UserServices.bodegaPorDefectoMAT()!='ok'){
      this.show(UserServices.bodegaPorDefectoMAT());
      return;
    }
    var param:any={}
    param.CodBodegaMat=UserServices.codBodegaPorDefecto;
    lote=BodegaServices.quitarCodArticuloDeLote(lote);
    param.Lote=lote;
    this.ms.detalleLote={};
    this.borrarLogServer=true;
    this.cargandoInfoLote=true;
    this.bodegaService.getDetalleLotePesaje(param).subscribe(me=>{
      this.cargandoInfoLote=false;
      console.log(me);
      if(me && me.error){
        this.show(me.error);
        return;
      }
      if(!me)
        this.show("El lote "+lote+" no se encuentra en pesaje!!");
      else
          this.ms.detalleLote=me;
    }, error=>{
      this.cargandoInfoLote=false;
      if(error && error.message)
        this.show(error.message)
    });
  }
  clearLote(){
    this.borrarLogServer=true;
    console.log('clear');
    this.ms={};
  }
  onReadQrError(error){
    if(error){
      console.log(error);
      this.show(error);
    }
  }
  transferir(){
    console.log(this.ms);
    return;
    if(!this.valid())
      return;
    this.ms.ClientId=this.clientId;
    this.ms.Responsable = this.userService.currentUser.Nombre;
    console.log(this.ms);
    this.transfiriendo=true;
    
    this.bodegaService.transferFromPesajeToMat(this.ms).subscribe(me=>{
      console.log(me);
      this.transfiriendo=false;
      if(me.Error)
        this.show('Error: '+me.Error);
      else{
        if(me.Id>0){
          var msg="Transferencia Exitosa en SAP TS Num: "+me.DocNum;
          this.show(msg);
          this.limpiarPantalla();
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
  limpiarPantalla(){
    this.ms={}; 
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
    if(!this.ms.UbicacionMatDestino){
      this.show('Debe seleccionar la ubicación de destino!!');
      return false;
    }
    return true;
  }

}
