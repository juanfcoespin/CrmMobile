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
  numEtiquetasPorPagina:number=200;
  paginas:number=0;
  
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
      const cantBultos=this.data.Bultos;
      if(cantBultos==0)
        this.data.Bultos=1;
      for(let i=1;i<=cantBultos;i++){
        this.bultos.push(i);
      }
      this.paginas=cantBultos / this.numEtiquetasPorPagina;
      this.setPaginas();    
    }
  }
  setPaginas(){
    if(this.paginas<1)
        this.paginas=1;
    if(this.paginas>1 && this.paginas<2)
      this.paginas=2;
    if(this.paginas>2 && this.paginas<3)
      this.paginas=3;
    if(this.paginas>3 && this.paginas<4)
      this.paginas=4;
    if(this.paginas>4 && this.paginas<5)
      this.paginas=5;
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
    console.log(this.imgBultos);
  }
  async generateImgBultos(){
    try{
      if(this.imgBultos.length==0){
        this.cargandoVistaPrevia=true;
        const cantBultos=this.data.Bultos;
        var node=document.getElementById(this.idComponent+'Tmp');
        for(let i=1;i<=cantBultos;i++){
          var strHtml="<b>Bulto</b>: "+i+" de "+cantBultos;
          console.log(strHtml);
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
