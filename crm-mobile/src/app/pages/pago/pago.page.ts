import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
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
  constructor(public a: AlertController, private pagoServices: PagoServices, public photoService: PhotoService) {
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
  registrarPago(){
    if(!this.valid())
      return;
    console.log(this.pagoServices.pago);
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
    let valorUltimaFactura = this.pagoServices.pago.facturasAPagar[idexUltimaFactura].total;
    let valorMenosUltimaFactura = this.pagoServices.pago.totalAPagar-valorUltimaFactura;
    if(this.pagoServices.pago.totalPagado<valorMenosUltimaFactura){
      this.show("Debe Abonar algo a la última factura seleccionada, caso contrario desmárquela del apartado anterior!!",'Advertencia');
      return false;
    }
    
    return true;
  }
}
