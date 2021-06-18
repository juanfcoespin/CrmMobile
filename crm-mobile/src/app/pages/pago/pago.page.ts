import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ClientServices } from 'src/app/services/clientServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { PhotoService } from 'src/app/services/photo.service';
import { NumberUtils } from 'src/app/utils/numberUtils';
import { BasePage } from '../basePage';

@Component({
  selector: 'app-pago',
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
})
export class PagoPage extends BasePage implements OnInit {

  viewButtonCamara: boolean=false;
  constructor(public a: AlertController, private pagoServices: PagoServices,
     public notificatioService: NotificationServices,
     public photoService: PhotoService, private route: Router, private cs: ClientServices) {
    super(a);
    this.photoService.onPhotoTaked().subscribe(photoData=>{
      this.pagoServices.pago.photoComprobanteData=photoData;
    });
  }

  ngOnInit() {
    this.checkButtonCamara();
  }
  checkButtonCamara(){
    let tipoPago=this.pagoServices.pago.tipoPago;
    this.viewButtonCamara=false;
    switch(tipoPago){
      case "Transferencia":
        this.viewButtonCamara=true;
        break;
      case "Cheque":
        this.viewButtonCamara=true;
        break;
    }
  }
  tomarFoto(){
    this.photoService.takePhoto();
  }
  transform(value){
    return NumberUtils.transform(value);
  }
  
  valid(){
    if(this.pagoServices.pago.totalPagado==0){
      this.show("Debe registrar el valor pagado!!",'Advertencia');
      return false;
    }
    if(this.pagoServices.pago.tipoPago==''){
      this.show("Debe registrar el tipo de pago!!",'Advertencia');
      return false;
    }
    if(this.pagoServices.pago.totalPagado>this.pagoServices.pago.totalAPagar){
      this.show("El valor pagado no puede ser mayor a la suma de las facturas a pagar",'Advertencia');
      return false;
    }
    //que cubra algo de la última factura seleccionada
    const idexUltimaFactura=this.pagoServices.pago.facturasAPagar.length-1;
    let saldoUltimaFactura = this.pagoServices.pago.facturasAPagar[idexUltimaFactura].toPay;
    let valorMenosUltimaFactura = this.pagoServices.pago.totalAPagar-saldoUltimaFactura;
    if(this.pagoServices.pago.totalPagado<=valorMenosUltimaFactura){
      this.show("El monto registrado como pagado no cubre las facturas con deuda seleccionadas!!",'Advertencia');
      return false;
    }
    if(this.pagoServices.pago.tipoPago!='Efectivo' && !this.pagoServices.pago.photoComprobanteData){
      this.show("Debe tomar una foto al comprobante de pago!!");
      return false;
    }
    if(this.pagoServices.pago.tipoPago=='Transferencia'){
      if(!this.pagoServices.pago.CodigoCuentaJB){
        this.show("Debe registrar la cuenta de la transferencia!!");
        return false;
      }
    }
    if(this.pagoServices.pago.tipoPago=='Cheque'){
      if(!this.pagoServices.pago.FechaVencimientoChequeStr){
        this.show("Debe registrar la fecha de vencimiento del cheque!!");
        return false;
      }
    }
    if(this.pagoServices.pago.tipoPago=='Cheque' || this.pagoServices.pago.tipoPago=='Transferencia'){
      if(!this.pagoServices.pago.RefBancaria || this.pagoServices.pago.RefBancaria <= 0){
        this.show("Debe registrar el número de Transferencia o cheque!!");
        return false;
      }
    }
    return true;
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
}
