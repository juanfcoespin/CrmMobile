import { Component, Input, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { AlertController, AngularDelegate } from '@ionic/angular';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';
import * as htmlToImage from 'html-to-image';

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
  imgBultos: any[]=[]; // para poner en número de bulto
  base64Img: any;
  idComponent: string;
  stringData: string=null;
  cargandoVistaPrevia: boolean=false;
  textoBtn:string='Imprimir QR(s)';
  altoEtiqueta:number;
  //numEtiquetasPorPagina:number=200;
  
  pageStart = 0;
  records=200;
  
  constructor(ac: AlertController, private printer: Printer) {
    super(ac);
    this.idComponent=StringUtils.getUnicKey();
    this.setPrinterOption();   
    this.altoEtiqueta=ConfigUtils.altoEtiqueta;
  }
  next() {
    this.pageStart += this.records; 
  }

  prev() {
    this.pageStart -= this.records;
  }

  setPrinterOption(){
    this.printerOption.monochrome=true;
    this.printerOption.orientation='landscape'; //horizontal
    this.printerOption.autoFit=false;
    this.printerOption.margin=false;
  }
  
  ngOnInit() {
    if(this.data){
      if(this.data.Lote){
        this.stringData=ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo') + this.data.Lote;
      }
      if(this.data.CodArticulo)
        this.stringData+='&codArticulo='+this.data.CodArticulo;
      console.log(this.stringData);
      let cantBultos=this.data.Bultos;
      if(cantBultos==0){
        cantBultos=1;
        this.data.Bultos=1;
      }
      for(let i=1;i<=cantBultos;i++){
        this.bultos.push(i);
      }
    }
  }
    
  generateImageDataQr(){
    this.cargandoVistaPrevia=true;
    var node=document.getElementById('image-section'+this.idComponent);
    if(!this.base64Img){
      htmlToImage.toPng(node).then(dataUrl=> {
        this.base64Img=dataUrl;
        this.cargandoVistaPrevia=false;
      }).catch(error=> {
        console.error('error en la generacion de la imagen base64', error);
      });
    }
    this.generateImgBultos();
  }
  async generateImgBultos(){
    try{
      console.log(this.bultos);
      console.log(this.data);
      console.log(this.imgBultos);
      if(this.imgBultos.length==0){
        this.cargandoVistaPrevia=true;
        const cantBultos=this.data.Bultos;
        var node=document.getElementById(this.idComponent+'Tmp');
        for(let i=1;i<=cantBultos;i++){
          var strHtml="<b>Bulto</b>: "+i+" de "+cantBultos;
          node.innerHTML = strHtml;
          var base64Img = await htmlToImage.toPng(node);
          this.imgBultos.push(base64Img);
        }
        node.style.display='none';
        this.cargandoVistaPrevia=false;
      }
    }catch(error){
      console.log(error);
      this.cargandoVistaPrevia=false;
    }
    
  }
  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }
  printQr(){
    const printArea=document.getElementById(this.idComponent).innerHTML;
    this.printer.print(printArea,this.printerOption);
  }
}
