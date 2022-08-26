import { Component, Input, OnInit } from '@angular/core';
import { PDFGenerator} from '@awesome-cordova-plugins/pdf-generator';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { AlertController } from '@ionic/angular';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';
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
  
  
  constructor(ac: AlertController, private printer: Printer) {
    super(ac);
    this.idComponent=StringUtils.getUnicKey();
    this.setPrinterOption();   
    console.log(this.data);
    
  }

  setPrinterOption(){
    this.printerOption.monochrome=true;
    this.printerOption.orientation='landscape'; //horizontal
    this.printerOption.autoFit=true;
    this.printerOption.margin=false;
    this.printerOption.font={
      size: 8,
      name: null,
      italic: null,
      bold: false,
      align: null,
      color: null
    };
    
  }
  ngOnInit() {
    if(this.data){
      if(this.data.Lote){
        this.stringData=ConfigUtils.urlConsultaLoteArticulo + this.data.Lote;
      } 
      if(this.data.Bultos==0)
        this.data.Bultos=1;
      for(let i=1;i<=this.data.Bultos;i++){
        this.bultos.push(i);
      }
    }
  }
  printQr2(){
    const printArea=document.getElementById(this.idComponent).innerHTML;
    let printHandler = document.createElement('div');
    printHandler.innerHTML=printArea;
    printHandler.style.font='size: 8px';
    /*PDFGenerator.fromData(printArea, options).then(base64String =>{
      console.log(base64String);
      //this.printer.print('base64://'+base64String);
      //this.printer.print("base64://"+base64String.split('base64,')[1])
    }).catch(err=>this.show(err));*/
    //console.log(printArea);
    let html="<div style='font: size: 6 px'>hola</div>";
    html+="<div style='font: size: 8 px'>hola2</div>";
    html+="<div style='font: size: 10 px'>hola3</div>";
    //this.printer.print(html, this.printerOption);
    this.printer.print(html);
    
  }
  printQr(){
    const printArea=document.getElementById(this.idComponent).innerHTML;
    let printHandler = document.createElement('div');
    printHandler.innerHTML=printArea;
    toJpeg(printHandler).then(base64Img=>{
      let imgSrc= "data:image/jpeg;base64,"+base64Img;
      const html="<img src='"+imgSrc+"'/>";
      console.log(html);
      this.printer.print(html);
    })
  }
}
