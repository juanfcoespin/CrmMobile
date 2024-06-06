import { Component, OnInit } from '@angular/core';
import { PagoServices } from 'src/app/services/pagoServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import * as htmlToImage from 'html-to-image';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { UserServices } from 'src/app/services/userServices';

@Component({
  selector: 'app-print-recibo',
  templateUrl: './print-recibo.page.html',
  styleUrls: ['./print-recibo.page.scss'],
})
export class PrintReciboPage implements OnInit {
  cargandoVistaPrevia: boolean=false;
  fechaImpresion: string;
  base64Img:string;
  vendedor:string;
  printerOption: PrintOptions={};
  pago: any={};
  constructor(public pagoService: PagoServices, private printer: Printer, private userService: UserServices) { 
    console.log(this.userService.currentUser);
    if(this.userService.currentUser && this.userService.currentUser.Nombre)
      this.vendedor= this.userService.currentUser.Nombre;
  }

  ngOnInit() {
    this.pagoService.onPrintRecibo().subscribe(()=>{
      this.base64Img=null;
      this.iniciar();  
    });
  }
  iniciar(){
    this.base64Img=null;
    this.pago=this.pagoService.pago;
    console.log(this.pago);
    this.fechaImpresion=StringUtils.getCurrentDate();
  }
  generateImageData(){
    if(this.base64Img){
      this.print();
      return;
    }
    this.cargandoVistaPrevia=true;
    console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
    var node=document.getElementById('printHtmlArea');
    console.log(node);
    htmlToImage.toPng(node).then(dataUrl=> {
      //console.log(dataUrl)
      this.base64Img=dataUrl;
      node.style.display='none';
      this.delay(500).then(()=>{ //por tiempos de procesamiento la ultima etiqueta no se carga sin esto
        this.print();
        this.cargandoVistaPrevia=false;
        console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
      });
    }).catch(error=> {
      console.error('error en la generacion de la imagen base64', error);
    });
  }
  print(){
    console.log('print');
    const printArea=document.getElementById("printImgArea").innerHTML;
    //console.log(printArea);
    this.printer.print(printArea,this.printerOption);
  }

  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }

}
