import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DocCarteraMsg } from 'src/app/msg/carteraMsg';
import { PagoMsg, TipoPagoMsg } from 'src/app/msg/PagoMsg';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { PhotoService } from 'src/app/services/photo.service';
import { NumberUtils } from 'src/app/utils/numberUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { BasePage } from '../basePage';

@Component({
  selector: 'app-pago',
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
})
export class PagoPage extends BasePage implements OnInit {

  viewButtonCamara: boolean=false;
  bancos: any[]=[];
  isEditingTipoPago: boolean=false;
  currentTipoPago: TipoPagoMsg=new TipoPagoMsg();
  bancosJB: any[]=[];
  puedeRegistrarPago:boolean=true;
  constructor(public a: AlertController, public pagoServices: PagoServices,
     public notificatioService: NotificationServices, public catalogService: CatalogServices,
     public photoService: PhotoService, private route: Router, private cs: ClientServices) {
    super(a);
    this.photoService.onPhotoTaked().subscribe(photoData=>{
      this.pagoServices.pago.photoComprobanteData=photoData;
    });
    this.setCatalogos()
  }
  ngOnInit() {
    this.cancelEditTipoPago();
  }
  setCatalogos(){
    //bancos JB
    this.bancosJB.push({
      "code": "_SYS00000000689",
      "name": "Pichincha Cta Cte 3020975604"
    });
    this.bancosJB.push({
      "code": "_SYS00000000690",
      "name": "Produbanco Cta Cte 02005133846"
    });
    this.bancosJB.push({
      "code": "_SYS00000000691",
      "name": "Internacional Cta Cte 0500601729"
    });

    //bancos
    this.bancos=this.catalogService.getCatalogByName('banks');
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      this.pagoServices.pago=new PagoMsg();
      if(catalogName=='banks'){
        this.bancos=this.catalogService.getCatalogByName('banks');
      }
      this.cancelEditTipoPago();
    });
  }
  tomarFoto(){
    this.photoService.takePhoto();
  }
  transform(value){
    return NumberUtils.transform(value);
  }
  tieneTipoPago(tipoPago){
    for(let tp of this.pagoServices.pago.tiposPago){
      //se puede registrar mas de un cheque
      if(tp.tipoPago!="Cheque" && tp.tipoPago==tipoPago)
        return true;
    }
    return false;
  }
  getTipoPago(tipoPago){
    for(let tp of this.pagoServices.pago.tiposPago){
      if(tp.tipoPago==tipoPago)
        return tp;
    }
    return null;
  }
  valid(){
    if(this.pagoServices.pago.totalPagado==0){
      this.show("Debe registrar el pago en al menos un tipo de pago",'Advertencia');
      return false;
    }
    
    if(this.pagoServices.pago.tiposPago.length>0 && !this.pagoServices.pago.photoComprobanteData){
      if(this.tieneTipoPago('Transferencia') || this.tieneTipoPago('Cheque')){
        this.show("Debe tomar una foto al comprobante de pago",'Advertencia');
        return false;
      }
    }
    
    //que cubra algo de la última factura seleccionada
    const idexUltimaFactura=this.pagoServices.pago.facturasAPagar.length-1;
    let saldoUltimaFactura = DocCarteraMsg.getToPayMasProntoPago(this.pagoServices.pago.facturasAPagar[idexUltimaFactura]);
    let pendienteDePago =  this.pagoServices.pago.totalAPagar-this.pagoServices.pago.totalPagado;
    //Si no se ha hecho ningún abono a la última factura
    
    let diff= Math.abs(saldoUltimaFactura-pendienteDePago);
    if(diff<1){ //el saldoUltimaFactura coincide con el pendienteDePago
      this.show("El monto registrado como pagado no cubre las facturas con deuda seleccionadas!!",'Advertencia');
      return false;
    }
    
    return true;
  }
  
  tipoPagoValid(tipoPago: TipoPagoMsg){
    if(!tipoPago.tipoPago){
      this.show("Debe registrar el tipo de pago!!");
      return false;
    }
    if(tipoPago.monto==0){
      this.show("Debe registrar el monto del pago!!");
      return false;
    }
    if(NumberUtils.round(tipoPago.monto,2) > NumberUtils.round(this.pagoServices.pago.totalAPagar,2)){
      this.show("El monto del pago no puede ser superior al valor total de las facturas!!",'Advertencia');
      return false;
    }
    if(!this.isEditingTipoPago){
      const sumaPagos=this.pagoServices.pago.totalPagado+tipoPago.monto;
      if(NumberUtils.round(sumaPagos,2) > NumberUtils.round(this.pagoServices.pago.totalAPagar,2)){
        this.show("La suma de los pagos no puede ser superior al valor total de las facturas!!",'Advertencia');
        return false;
      }
    }
    if(!this.isEditingTipoPago && this.tieneTipoPago(tipoPago.tipoPago)){
      this.show("Ya está registrado el tipo pago: "+tipoPago.tipoPago+"!!");
      this.cancelEditTipoPago();
      return false;
    }
    switch(tipoPago.tipoPago){
      case 'Transferencia':
        if(!tipoPago.CodigoCuentaJB){
          this.show("Debe registrar la cuenta de la transferencia!!");
          return false;
        }
        if(!tipoPago.NumTransferencia){
          this.show("Debe registrar el número de transferencia!!");
          return false;
        }
        break;
      case 'Cheque':
        if(!tipoPago.CodigoBanco){
          this.show("Debe registrar el banco al que pertenece el cheque!!");
          return false;
        } 
        if(!tipoPago.Posfechado){
          this.show("Debe indicar si el cheque es posfechado!!");
          return false;
        }
        if(!tipoPago.NumCheque){
          this.show("Debe registrar el número de cheque!!");
          return false;
        }
        if(!tipoPago.FechaVencimientoChequeStr){
          this.show("Debe registrar la fecha de vencimiento del cheque!!");
          return false;
        }
        break;
    }
    return true;
  }
  setBancoTxt(){
    this.pagoServices.pago.tiposPago.forEach(tp=>{
      if(!tp.bancoTxt){
        switch(tp.tipoPago){
          case "Transferencia":
            this.bancosJB.forEach(b=>{
              if(b.code==tp.CodigoCuentaJB)
                tp.bancoTxt=b.name;
            });
            break;
          case "Cheque":
            this.bancos.forEach(b=>{
              if(b.Cod==tp.CodigoBanco)
                tp.bancoTxt=b.Nombre;
            });
            break;
        }
      }
    });
  }
  registrarTipoPago(){
    if(this.tipoPagoValid(this.currentTipoPago)){
      //para que al limpiar currentTipoPago no se pierda la referencia del objeto
      //y se guarde una copia del objeto
      if(!this.isEditingTipoPago)
        this.currentTipoPago.setUniqueKey();
      let tipoPago=ObjectUtils.getObjectCopy(this.currentTipoPago);
      if(this.isEditingTipoPago){
        let id=this.pagoServices.pago.tiposPago.findIndex(tp=>tp.key==tipoPago.key);
        this.pagoServices.pago.tiposPago[id]=tipoPago;

      }else{
        this.pagoServices.pago.tiposPago.push(tipoPago);
      }
      this.cancelEditTipoPago();
    }
  }
  editTipoPago(tp){
    this.currentTipoPago=ObjectUtils.getObjectCopy(tp);
    console.log(this.currentTipoPago);
    this.isEditingTipoPago=true;
    this.puedeRegistrarPago=true;
  }
  deleteTipoPago(tipoPago){
    let id=this.pagoServices.pago.tiposPago.findIndex(tp=>tp.key==tipoPago.key);
    this.pagoServices.pago.tiposPago.splice(id,1);
    this.cancelEditTipoPago();
  }
  cancelEditTipoPago(){
    this.isEditingTipoPago=false;
    this.currentTipoPago=new TipoPagoMsg();
    this.setBancoTxt();
    PagoMsg.setTotalPagado(this.pagoServices.pago);
    this.setMontoTipoPago();
    this.puedeRegistrarPago=this.pagoServices.pago.totalPagado<this.pagoServices.pago.totalAPagar;
  }
  setMontoTipoPago(){
    this.currentTipoPago.monto=this.pagoServices.pago.totalAPagar-this.pagoServices.pago.totalPagado;
    if(this.currentTipoPago.monto<1) // por los decimales
      this.currentTipoPago.monto=0;

    if(this.currentTipoPago.monto>0)
      this.currentTipoPago.monto=parseFloat(this.currentTipoPago.monto.toFixed(2));
  }
  modificarFacturasAPagar(){
    /*
      La facturas se modifican desde cartera

      - cada documento tiene los campos
        - inCache
        - editedFromCache
        - selected (cuando se selecciona el documento para pago)
        - habilitado (para selecciona los documentos en orden de vencimiento)
      - En carta los documentos se muestran si cumplen las siguientes condiciones
        !inCache or editedFromCache
      - 
    */
    this.route.navigateByUrl('tabs/cartera');
  }
  registrarPago(){
    if(!this.valid())
      return;
    if(!this.pagoServices.pago.key){
      this.pagoServices.pago.setUniqueKey();
      this.pagoServices.pago.CodCliente=this.cs.selectedClient.id;
      this.pagoServices.pago.client=this.cs.selectedClient.name;
    }  
    this.notificatioService.saveItemOnCache(this.pagoServices.pago, 'pagos');
    this.show("Pago Guardado Correctamente. Recuerde sincronizarlo para que se envíe a planta central!!");
    this.route.navigateByUrl('tabs/client');
    console.log(this.pagoServices.pago);
  }
  imprimirRecibo(){
    this.route.navigateByUrl('tabs/printPago').then(()=>{
      console.log('navego');
      this.pagoServices.printRecibo();
    });
    
  }
}
