import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { DocCarteraMsg } from 'src/app/msg/carteraMsg';
import { CatalogServices } from 'src/app/services/catalogServices';
import { ClientServices } from 'src/app/services/clientServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { PhotoService } from 'src/app/services/photo.service';
import { NumberUtils } from 'src/app/utils/numberUtils';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { BasePage } from '../../basePage';
import { StringUtils } from 'src/app/utils/stringUtils';
import { HeaderServices } from 'src/app/services/headerServices';
import { url } from 'inspector';
import { UserServices } from 'src/app/services/userServices';

@Component({
  selector: 'app-pago',
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
})
export class PagoPage extends BasePage implements OnInit {
  pago: any={};
  viewButtonCamara: boolean=false;
  bancos: any[]=[];
  isEditingTipoPago: boolean=false;
  currentTipoPago: any={};//TipoPagoMsg=new TipoPagoMsg();
  bancosJB: any[]=[];
  
  constructor(
     public a: AlertController, 
     public actionSheetController: ActionSheetController,
     public pagoServices: PagoServices,
     private alertController: AlertController,
     private headerService: HeaderServices,
     private userService: UserServices,
     public notificatioService: NotificationServices, public catalogService: CatalogServices,
     public photoService: PhotoService, private route: Router, private cs: ClientServices) {
    super(a);
    this.photoService.onPhotoTaked().subscribe(photoData=>{
      this.pago.fotosComprobantes.push(photoData);
    });
    this.headerService.onPageChanged().subscribe(urlPage=>{
      console.log(urlPage);
      if(urlPage=='/tabs/pago'){
        console.log('por init por header')
        this.inicializarPagina();
      }
    });
    this.notificatioService.onItemEdit().subscribe(me=>{
      console.log(me);
      if(me && me.cacheName=='pagos'){
        console.log('pago de cache');
        this.pago=me.cacheItem;
        console.log(this.pago);
      }
      
    });
    this.setCatalogos()
  }
  inicializarPagina(){
    console.log('inicializarPagina');
    this.pago={};
    this.pago.facturasAPagar=PagoServices.facturasAPagar;
    this.pago.totalPagado=0;
    this.pago.tiposPago=[];
    this.pago.fotosComprobantes=[];
    this.pago.totalAPagar=PagoServices.getTotalAPagar(this.pago.facturasAPagar);
    console.log(this.pago);
    this.setBancoTxt();
  }
  ngOnInit() {}
  cancelEditTipoPago(){
    this.isEditingTipoPago=false;
    PagoServices.setTotalPagado(this.pago);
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
      if(catalogName=='banks'){
        this.bancos=this.catalogService.getCatalogByName('banks');
      }
    });
  }
  tomarFoto(){
    this.photoService.takePhoto();
  }
  transform(value){
    if(!value)
      return value;
    return NumberUtils.transform(value);
  }
  tieneTipoPagoYBanco(){
    for(let tp of this.pago.tiposPago){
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
    for(let tp of this.pago.tiposPago){
      if(tp.tipoPago==tipoPago)
        return true;
    }
    return false;
  }
  getTipoPago(tipoPago){
    for(let tp of this.pago.tiposPago){
      if(tp.tipoPago==tipoPago)
        return tp;
    }
    return null;
  }
  valid(){
    if(this.pago.totalPagado==0){
      this.show("Debe registrar el pago en al menos un tipo de pago",'Advertencia');
      return false;
    }
    
    if(this.pago.tiposPago.length>0 && this.pago.fotosComprobantes.length==0){
      if(this.tieneTipoPago('Transferencia') || this.tieneTipoPago('Cheque')){
        this.show("Debe tomar una foto al comprobante de pago",'Advertencia');
        return false;
      }
    }
    
    //que cubra algo de la última factura seleccionada
    const idexUltimaFactura=this.pago.facturasAPagar.length-1;
    let saldoUltimaFactura = DocCarteraMsg.getToPayMasProntoPago(this.pago.facturasAPagar[idexUltimaFactura]);
    let pendienteDePago =  this.pago.totalAPagar-this.pago.totalPagado;
    //Si no se ha hecho ningún abono a la última factura
    
    let diff= Math.abs(saldoUltimaFactura-pendienteDePago);
    if(diff<1){ //el saldoUltimaFactura coincide con el pendienteDePago
      this.show("El monto registrado como pagado no cubre las facturas con deuda seleccionadas!!",'Advertencia');
      return false;
    }
    
    return true;
  }
  
  tipoPagoValid(){
    console.log(this.currentTipoPago);
    console.log(this.pago);
    if(!this.currentTipoPago.tipoPago){
      this.show("Debe registrar el tipo de pago!!");
      return false;
    }
    if(this.currentTipoPago.monto==0){
      this.show("Debe registrar el monto del pago!!");
      return false;
    }
    if(
      (NumberUtils.round(this.currentTipoPago.monto,2) > NumberUtils.round(this.pago.totalAPagar,2))
      || (NumberUtils.round(this.pago.totalPagado+this.currentTipoPago.monto,2) > NumberUtils.round(this.pago.totalAPagar,2))
    ){
      this.show("El monto del pago no puede ser superior al valor total de las facturas!!",'Advertencia');
      return false;
    }
    if(!this.isEditingTipoPago){
      const sumaPagos=this.pago.totalPagado+this.currentTipoPago.monto;
      if(NumberUtils.round(sumaPagos,2) > NumberUtils.round(this.pago.totalAPagar,2)){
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
        if(!this.currentTipoPago.fechaTransferencia){
          this.show("Debe registrar la fecha de la transferencia!!");
          return false;
        }
        if(!this.validarFechaNoMayorActual(this.currentTipoPago.fechaTransferencia)){
          this.show("La Fecha de transferencia no puede ser mayor a la actual!!");
          return false;
        }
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
  validarFechaNoMayorActual(input, compararHora = false): boolean {
    const fecha = this.toValidDate(input);
    if (!fecha) return false; // opción: lanzar error si prefieres

    const ahora = new Date();

    if (compararHora) {
      // comparar con precisión de milisegundos
      return fecha.getTime() <= ahora.getTime();
    } else {
      // comparar solo la parte de la fecha (día/mes/año)
      const fechaSinHora = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
      const hoySinHora = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
      return fechaSinHora.getTime() <= hoySinHora.getTime();
    }
  }
  toValidDate(input): Date | null {
    if (input == null) return null;

    if (input instanceof Date) {
      return isNaN(input.getTime()) ? null : input;
    }

    if (typeof input === 'number') {
      const d = new Date(input);
      return isNaN(d.getTime()) ? null : d;
    }

    if (typeof input === 'string') {
      // Si viene en formato "YYYY-MM-DD" es mejor parsearlo manualmente para evitar problemas de zona horaria
      const ymd = input.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (ymd) {
        const year = Number(ymd[1]);
        const month = Number(ymd[2]) - 1; // months 0-11
        const day = Number(ymd[3]);
        const d = new Date(year, month, day);
        return isNaN(d.getTime()) ? null : d;
      }
      // Intentar parseo general (ISO, timestamps en string, etc.)
      const d = new Date(input);
      return isNaN(d.getTime()) ? null : d;
    }

  return null;
}
  setBancoTxt(){
    this.setBancoTxt2(this.currentTipoPago);
    if(this.pago && this.pago.tiposPago){
      this.pago.tiposPago.forEach(tp=>{
        this.setBancoTxt2(tp);
      });
    }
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
    this.currentTipoPago={};
    this.setMontoTipoPago();
    console.log(this.pago);
    this.isEditingTipoPago=true;
  }
  registrarTipoPago(){
    if(this.tipoPagoValid()){
      //para que al limpiar currentTipoPago no se pierda la referencia del objeto
      //y se guarde una copia del objeto
      this.truncarNumTransferencia();
      
      let tipoPago=ObjectUtils.getObjectCopy(this.currentTipoPago);
      console.log(tipoPago);
      if(tipoPago.key){//edicion
        let index=this.pago.tiposPago.findIndex(tp=>tp.key==tipoPago.key);
        this.pago.tiposPago[index]=tipoPago;
      }else{ //insersión
        tipoPago.key=StringUtils.getUnicKey();
        this.pago.tiposPago.push(tipoPago);
      }
      PagoServices.setTotalPagado(this.pago);
      this.isEditingTipoPago=false;
    }else
      console.log('no valid');
  }
  editTipoPago(tp){
    this.currentTipoPago=ObjectUtils.getObjectCopy(tp);
    if(this.pago.totalPagado)
      this.pago.totalPagado-=this.currentTipoPago.monto;
    console.log(this.currentTipoPago);
    this.isEditingTipoPago=true;
  }
  deseaBorrar(tipoPago){
    this.presentActionSheet(tipoPago);
  }
  async deseaBorrarFoto(i){
    if(i<0)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          
          console.log('delete foto');
          this.pago.fotosComprobantes.splice(i,1);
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
    let id=this.pago.tiposPago.findIndex(tp=>tp.key==tipoPago.key);
    this.pago.tiposPago.splice(id,1);
    PagoServices.setTotalPagado(this.pago);
  }
  
  setMontoTipoPago(){
    this.currentTipoPago.monto=this.pago.totalAPagar-this.pago.totalPagado;
    if(this.currentTipoPago.monto<1) // por los decimales
      this.currentTipoPago.monto=0;

    if(this.currentTipoPago.monto>0)
      this.currentTipoPago.monto=parseFloat(this.currentTipoPago.monto.toFixed(2));
    console.log(this.currentTipoPago);
  }
  registrarPago(){
    if(!this.valid())
      return;
    if(!this.pago.key){
      this.pago.key=StringUtils.getUnicKey();
      this.pago.CodCliente=this.cs.selectedClient.id;
      this.pago.client=this.cs.selectedClient.name;
      console.log(this.cs.selectedClient);
      this.pago.rucClient=this.cs.selectedClient.ruc;
    }  
    this.pago.tiposPagoToSave = this.getTiposPagoToSave();
    this.pago.Vendedor=this.userService.currentUser.Nombre;
    console.log(this.pago);
    this.setNumRecibo();
    this.notificatioService.saveItemOnCache(this.pago, 'pagos');
    this.confirmarImprimir();
  }
  truncarNumTransferencia(){
    // en sap el NumTransferencia máximo es de 10 caracteres... se trunca a esta longitud
    console.log(this.currentTipoPago.NumTransferencia);
    if(this.currentTipoPago.NumTransferencia && this.currentTipoPago.NumTransferencia>0 && this.currentTipoPago.NumTransferencia.toString().length>10)
        this.currentTipoPago.NumTransferencia=this.currentTipoPago.NumTransferencia.toString().substring(0,10);
    console.log(this.currentTipoPago);
    
  }
  setNumRecibo(){
    this.pago.fechaImpresion=StringUtils.getCurrentDate(false, true);
    console.log(this.pago.fechaImpresion);
    //2024-06-14 11:48:06 a.m.
    var numRecibo=this.pago.fechaImpresion;
    // se reemplaza ':' '-' '.' y ' '
    numRecibo=numRecibo.replace(/[-.: ]/g, "");
    console.log(numRecibo);
    if(numRecibo.length>=14){
      numRecibo=numRecibo.substring(2,14);
    }
    if(this.userService.currentUser && this.userService.currentUser.IdVendor)
      numRecibo='RCJB'+this.userService.currentUser.IdVendor+numRecibo;
    this.pago.numRecibo= numRecibo;
    console.log(this.pago.numRecibo);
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
    let cheques=this.pago.tiposPago.filter(tp=>tp.tipoPago=='Cheque' && tp.Posfechado=='N');
    let chequesPosfechados=this.pago.tiposPago.filter(tp=>tp.tipoPago=='Cheque' && tp.Posfechado=='S');
    //registro de pagos en efectivo y transferencias
    this.pago.tiposPago.forEach(tp=>{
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
    console.log(ms);    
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
      console.log(this.pago);
      this.pagoServices.printRecibo(this.pago);
    });
    
  }
}
