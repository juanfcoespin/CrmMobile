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
  }

  ngOnInit() {
    console.log(this.pagoServices.pago.facturasAPagar)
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
    console.log(tipoPago);
  }
  tomarFoto(){
    this.photoService.addNewToGallery();
  }
  transform(value){
    return NumberUtils.transform(value);
  }
  registrarPago(){
    if(!this.valid())
      return;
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
    
    return true;
  }
}
