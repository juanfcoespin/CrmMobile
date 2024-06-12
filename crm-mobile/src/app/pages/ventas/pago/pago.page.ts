import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { DocCarteraMsg } from 'src/app/msg/carteraMsg';
import { PagoMsg, TipoPagoMsg } from 'src/app/msg/PagoMsg';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { PhotoService } from 'src/app/services/photo.service';
import { NumberUtils } from 'src/app/utils/numberUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { BasePage } from '../../basePage';
import { StringUtils } from 'src/app/utils/stringUtils';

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
  constructor(
     public a: AlertController, 
     public actionSheetController: ActionSheetController,
     public pagoServices: PagoServices,
     private alertController: AlertController,
     public notificatioService: NotificationServices, public catalogService: CatalogServices,
     public photoService: PhotoService, private route: Router, private cs: ClientServices) {
    super(a);
    this.photoService.onPhotoTaked().subscribe(photoData=>{
      this.pagoServices.pago.fotosComprobantes.push(photoData);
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
    this.bancos.forEach(b=>b.name=b.Nombre);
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
  tieneTipoPagoYBanco(){
    for(let tp of this.pagoServices.pago.tiposPago){
      if(tp.tipoPago==this.currentTipoPago.tipoPago && tp.bancoTxt==this.currentTipoPago.bancoTxt){
        if(tp.tipoPago=='Transferencia' && tp.NumTransferencia==this.currentTipoPago.NumTransferencia)
          return true;
        if(tp.tipoPago=='Cheque' && tp.NumCheque==this.currentTipoPago.NumCheque)
          return true;
      }
    }
    return false;
  }
  tieneTipoPago(tipoPago){
    for(let tp of this.pagoServices.pago.tiposPago){
      if(tp.tipoPago==tipoPago)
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
    
    if(this.pagoServices.pago.tiposPago.length>0 && this.pagoServices.pago.fotosComprobantes.length==0){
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
  
  tipoPagoValid(){
    if(!this.currentTipoPago.tipoPago){
      this.show("Debe registrar el tipo de pago!!");
      return false;
    }
    if(this.currentTipoPago.monto==0){
      this.show("Debe registrar el monto del pago!!");
      return false;
    }
    if(NumberUtils.round(this.currentTipoPago.monto,2) > NumberUtils.round(this.pagoServices.pago.totalAPagar,2)){
      this.show("El monto del pago no puede ser superior al valor total de las facturas!!",'Advertencia');
      return false;
    }
    if(!this.isEditingTipoPago){
      const sumaPagos=this.pagoServices.pago.totalPagado+this.currentTipoPago.monto;
      if(NumberUtils.round(sumaPagos,2) > NumberUtils.round(this.pagoServices.pago.totalAPagar,2)){
        this.show("La suma de los pagos no puede ser superior al valor total de las facturas!!",'Advertencia');
        return false;
      }
    }
    if(!this.isEditingTipoPago && this.currentTipoPago.tipoPago=="Efectivo" && this.tieneTipoPago("Efectivo")){
      this.show("Ya está registrado el tipo pago: Efectivo!!");
      return false;
    }
    this.setBancoTxt();
    if(!this.isEditingTipoPago && this.currentTipoPago.tipoPago!="Efectivo" && this.tieneTipoPagoYBanco()){
      this.show("Transaccion duplicada con el tipo pago:"+this.currentTipoPago.tipoPago+" y banco "+this.currentTipoPago.bancoTxt+"!!");
      return false;
    }
    switch(this.currentTipoPago.tipoPago){
      case 'Transferencia':
        if(!this.currentTipoPago.CodigoCuentaJB){
          this.show("Debe registrar la cuenta de la transferencia!!");
          return false;
        }
        if(!this.currentTipoPago.NumTransferencia){
          this.show("Debe registrar el número de transferencia!!");
          return false;
        }
        break;
      case 'Cheque':
        if(!this.currentTipoPago.CodigoBanco){
          this.show("Debe registrar el banco al que pertenece el cheque!!");
          return false;
        } 
        if(!this.currentTipoPago.Posfechado){
          this.show("Debe indicar si el cheque es posfechado!!");
          return false;
        }
        if(!this.currentTipoPago.NumCheque){
          this.show("Debe registrar el número de cheque!!");
          return false;
        }
        if(!this.currentTipoPago.FechaVencimientoChequeStr){
          this.show("Debe registrar la fecha de vencimiento del cheque!!");
          return false;
        }
        break;
    }
    return true;
  }
  setBancoTxt(){
    this.setBancoTxt2(this.currentTipoPago);
    this.pagoServices.pago.tiposPago.forEach(tp=>{
      this.setBancoTxt2(tp);
    });
  }
  onBancoSelected(e){
    console.log(e);
    this.currentTipoPago.CodigoBanco=e.Cod;
    console.log(this.currentTipoPago);
  }
  setBancoTxt2(tp){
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
  agregarTipoPago(){
    this.isEditingTipoPago=true;
  }
  registrarTipoPago(){
    if(this.tipoPagoValid()){
      //para que al limpiar currentTipoPago no se pierda la referencia del objeto
      //y se guarde una copia del objeto
      let tipoPago=ObjectUtils.getObjectCopy(this.currentTipoPago);
      console.log(tipoPago);
      if(tipoPago.key){//edicion
        let index=this.pagoServices.pago.tiposPago.findIndex(tp=>tp.key==tipoPago.key);
        this.pagoServices.pago.tiposPago[index]=tipoPago;
      }else{ //insersión
        tipoPago.key=StringUtils.getUnicKey();
        this.pagoServices.pago.tiposPago.push(tipoPago);
      }
      console.log(this.pagoServices.pago);
      this.cancelEditTipoPago();
    }else
      console.log('no valid');
  }
  editTipoPago(tp){
    this.currentTipoPago=ObjectUtils.getObjectCopy(tp);
    console.log(this.currentTipoPago);
    this.isEditingTipoPago=true;
    this.puedeRegistrarPago=true;
  }
  deseaBorrar(tipoPago){
    this.presentActionSheet(tipoPago);
  }
  async presentActionSheet(tipoPago) {
    if(!tipoPago)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          
          console.log('delete');
          this.deleteTipoPago(tipoPago);
        }
      }, {
        text: 'Cancelar',
        icon: 'close',
        role: 'cancel',
        handler: () => {}
      }]
    });
    await actionSheet.present();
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
    this.pagoServices.pago.tiposPagoToSave = this.getTiposPagoToSave();
    console.log(this.pagoServices.pago);
    this.notificatioService.saveItemOnCache(this.pagoServices.pago, 'pagos');
    this.confirmarImprimir();
  }
  async confirmarImprimir() {
    const alert = await this.alertController.create({
      header: 'Pago Guardado Correctamente!!',
      subHeader: 'Recuerde sincronizarlo para que se envíe a planta central. Desea Imprimir el recibo?',
      buttons: [
        {
          text: 'No',
          handler: () => {this.route.navigateByUrl('tabs/client');},
        },
        {
          text: 'Si',
          handler: () => {
            this.imprimirRecibo();
          },
        },
      ],
    });
    await alert.present();
  }

  getTiposPagoToSave(){
    let ms=[];
    let cheques=this.pagoServices.pago.tiposPago.filter(tp=>tp.tipoPago=='Cheque' && tp.Posfechado=='N');
    let chequesPosfechados=this.pagoServices.pago.tiposPago.filter(tp=>tp.tipoPago=='Cheque' && tp.Posfechado=='S');
    //registro de pagos en efectivo y transferencias
    this.pagoServices.pago.tiposPago.forEach(tp=>{
      if(tp.tipoPago!='Cheque'){
        ms.push(tp);
      }
    });
    //add cheques
    if(cheques.length>0){
      ms.push({
        tipoPago: 'Cheque',
        cheques: this.getCheques(cheques)
      });
    }
    

    //add cheques posfechados
    if(chequesPosfechados.length>0){
      ms.push({
        tipoPago: 'ChequePosfechado',
        cheques: this.getCheques(chequesPosfechados)
      });
    }
    return ms;
  }
  getCheques(me){
    let ms=[];
    me.forEach(tp=>{
      ms.push({
        bancoTxt: tp.bancoTxt,
        NumCheque: tp.NumCheque,
        monto: tp.monto,
        CodigoBanco: tp.CodigoBanco,
        FechaVencimientoChequeStr: tp.FechaVencimientoChequeStr,
        Posfechado: tp.Posfechado
      });
    });
    return ms;
  }
  imprimirRecibo(){
    this.route.navigateByUrl('tabs/printPago').then(()=>{
      console.log('navego');
      this.pagoServices.printRecibo();
    });
    
  }
}
