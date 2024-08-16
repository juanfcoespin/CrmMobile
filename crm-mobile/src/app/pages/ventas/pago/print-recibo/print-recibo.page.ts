import { Component, OnInit } from '@angular/core';
import { PagoServices } from 'src/app/services/pagoServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import * as htmlToImage from 'html-to-image';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { UserServices } from 'src/app/services/userServices';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-print-recibo',
  templateUrl: './print-recibo.page.html',
  styleUrls: ['./print-recibo.page.scss'],
})
export class PrintReciboPage implements OnInit {
  cargandoVistaPrevia: boolean=false;
  base64Img:string;
  vendedor:string;
  numRecibo: string;
  printerOption: PrintOptions={};
  pago: any={};
  constructor(public pagoService: PagoServices,
     private printer: Printer,
     private userService: UserServices) { 
    if(this.userService.currentUser && this.userService.currentUser.Nombre)
      this.vendedor= this.userService.currentUser.Nombre;
  }

  ngOnInit() {
    this.pagoService.onPrintRecibo().subscribe(pago=>{
      this.pago=pago;
      this.base64Img=null;
      this.iniciar();  
    });
  }
  iniciar(){
    this.base64Img=null;
    console.log(this.pago);
    
  }
 
  generateImageData(){
    this.cargandoVistaPrevia=true;
    console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
    var node=document.getElementById('printHtmlArea');
    htmlToImage.toPng(node).then(dataUrl=> {
      this.base64Img=dataUrl;
      this.delay(500).then(()=>{ //por tiempos de procesamiento la ultima etiqueta no se carga sin esto
        this.print();
        this.cargandoVistaPrevia=false;
        console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
      });
    }).catch(error=> {
      console.error('error en la generacion de la imagen base64', error);
    });
  }
  async print(){
    console.log('print');
    const printArea=document.getElementById("printImgArea").innerHTML;
    await this.printer.print(printArea,this.printerOption);
    this.base64Img=null;
  }

  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }

}
