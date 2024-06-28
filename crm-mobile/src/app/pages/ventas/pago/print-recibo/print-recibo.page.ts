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
  numRecibo: string;
  printerOption: PrintOptions={};
  pago: any={};
  constructor(public pagoService: PagoServices, private printer: Printer, private userService: UserServices) { 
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
    this.fechaImpresion=StringUtils.getCurrentDate();
    this.setNumRecibo();
  }
  setNumRecibo(){
    //2024-06-14 11:48:06 a.m
    this.numRecibo=this.fechaImpresion;
    this.numRecibo=this.numRecibo.replace('-','');
    this.numRecibo=this.numRecibo.replace('-','');
    this.numRecibo=this.numRecibo.replace(' ','');
    this.numRecibo=this.numRecibo.replace(':','');
    if(this.numRecibo.length>=5){
      this.numRecibo=this.numRecibo.substring(2,this.numRecibo.length-9);
    }
    if(this.userService.currentUser && this.userService.currentUser.IdVendor)
      this.numRecibo='RCJB'+this.userService.currentUser.IdVendor+this.numRecibo;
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
