import { Component, Input, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { AlertController, AngularDelegate } from '@ionic/angular';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';
import html2canvas from 'html2canvas';

import * as htmlToImage from 'html-to-image';
import { toPng, toJpeg, toBlob, toPixelData, toSvg } from 'html-to-image';


@Component({
  selector: 'app-print-qr-em',
  templateUrl: './print-qr-em.page.html',
  styleUrls: ['./print-qr-em.page.scss'],
})
export class PrintQrEMPage extends BasePage implements OnInit {
  @Input()
  data: any={};
  printerOption: PrintOptions={};
  bultos: any[]=[];
  idComponent: string;
  stringData: string=null;
  cargandoVistaPrevia: boolean=false;
  textoBtn:string='Imprimir QR(s)';
  altoEtiqueta:number;
  
  constructor(ac: AlertController, private printer: Printer) {
    super(ac);
    this.idComponent=StringUtils.getUnicKey();
    this.setPrinterOption();   
    this.altoEtiqueta=ConfigUtils.altoEtiqueta;
  }

  setPrinterOption(){
    this.printerOption.monochrome=true;
    this.printerOption.orientation='landscape'; //horizontal
    this.printerOption.autoFit=false;
    this.printerOption.margin=false;
  }
  
  ngOnInit() {
    if(this.data){
      //console.log(this.data);
      if(this.data.Lote){
        this.stringData=ConfigUtils.urlConsultaLoteArticulo + this.data.Lote;
      } 
      if(this.data.Bultos==0)
        this.data.Bultos=1;
      for(let i=1;i<=this.data.Bultos;i++){
        //this.bultos.push(i);
        this.bultos.push({
          numBulto: i,
          base64Img: null
        });
      }
    }
  }
  
  generateImageDataQr(){
    this.cargandoVistaPrevia=true;
    console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
    var procesado=0;
    var imprimir=false;
    this.bultos.forEach(b=>{
      var node=document.getElementById('image-section'+this.idComponent+'_'+b.numBulto);
      console.log(node);
      if(!b.base64Img){
        htmlToImage.toPng(node).then(dataUrl=> {
          //console.log(dataUrl)
          b.base64Img=dataUrl;
          node.style.display='none';
          procesado++;
          if(procesado==this.bultos.length){
            console.log(procesado);
            this.delay(500).then(()=>{ //por tiempos de procesamiento la ultima etiqueta no se carga sin esto
              this.printQr();
              this.cargandoVistaPrevia=false;
              console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
            });
          }
        }).catch(error=> {
          console.error('error en la generacion de la imagen base64', error);
        });
      }else
        imprimir=true;
    });
    if(imprimir){ // para que se manda una sola orde de impresion cuando previamente se ha seteado todas la imgbase64
      this.cargandoVistaPrevia=false;
      console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
      this.printQr();
    }
  }
  generateImageDataQr_canvas(){
    this.cargandoVistaPrevia=true;
    var procesado=0;
    var imprimir=false;
    this.bultos.forEach(b=>{
      var node=document.getElementById('image-section'+this.idComponent+'_'+b.numBulto);
      if(!b.base64Img){
        html2canvas(node).then(canvas=>{
          console.log('entro');
          b.base64Img=canvas.toDataURL();
          node.style.display='none';
          procesado++;
          if(procesado==this.bultos.length){
            console.log(procesado);
            this.cargandoVistaPrevia=false;
            this.delay(500).then(()=>{ //por tiempos de procesamiento la ultima etiqueta no se carga sin esto
              this.printQr();
            });
          }
        });
      }else
        imprimir=true;
    });
    if(imprimir){ // para que se manda una sola orde de impresion cuando previamente se ha seteado todas la imgbase64
      this.cargandoVistaPrevia=false;
      this.printQr();
    }
  }
  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }
  printQr(){
    console.log('print');
    const printArea=document.getElementById(this.idComponent).innerHTML;
    //console.log(printArea);
    this.printer.print(printArea,this.printerOption);
  }
}
