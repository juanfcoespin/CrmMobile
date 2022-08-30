import { Component, Input, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { AlertController, AngularDelegate } from '@ionic/angular';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';
import html2canvas from 'html2canvas';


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
  
  constructor(ac: AlertController, private printer: Printer) {
    super(ac);
    this.idComponent=StringUtils.getUnicKey();
    this.setPrinterOption();   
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
  async generateImageDataQr(){
    for(let numBulto of this.bultos){
      var node=document.getElementById('image-section'+this.idComponent+'_'+numBulto);
      var canvas= await html2canvas(node); 
      //html2canvas(node).then(canvas=>{
        var target=document.getElementById('target'+this.idComponent+'_'+numBulto);
        target.append(canvas);
        node.style.display='none';
        console.log(target);
      //});
    }
  }
  async printQr(){
    this.cargandoVistaPrevia=true;
    await this.generateImageDataQr();
    this.cargandoVistaPrevia=false;
    const printArea=document.getElementById(this.idComponent).innerHTML;
    this.printer.print(printArea,this.printerOption);
  }
}
