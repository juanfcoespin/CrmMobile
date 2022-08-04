import { Component, Input, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { PrintServices } from 'src/app/services/printServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-print-qr-em',
  templateUrl: './print-qr-em.page.html',
  styleUrls: ['./print-qr-em.page.scss'],
})
export class PrintQrEMPage implements OnInit {
  @Input()
  data: any={};
  
  printerOption: PrintOptions;
  bultos: any[]=[];
  idComponent: string;
  stringData: string=null;
  
  
  constructor(private printer: Printer, private printService: PrintServices) {
    this.idComponent=StringUtils.getUnicKey();
    this.setPrinterOption();   
    if(this.data && this.data.Lote){
      this.stringData=ConfigUtils.urlConsultaLoteArticulo + this.data.Lote;
    } 
  }
  setPrinterOption(){
    this.printerOption={};
    this.printerOption.monochrome=true;
    this.printerOption.paper={
      width:'102',
      height:'124',
      name: null,
      length: null
    };
    this.printerOption.orientation='portrait'; //horizontal
    /*this.printerOption.font={
      size: 9,
      name: null,
      italic: null,
      bold: false,
      align: null,
      color: null
    };*/
    this.printerOption.autoFit=false;
    this.printerOption.maxWidth='102';
    this.printerOption.maxHeight='124';
    this.printerOption.margin=false;
    

  }
  ngOnInit() {
    if(this.data){
      if(this.data.Bultos==0)
        this.data.Bultos=1;
      for(let i=1;i<=this.data.Bultos;i++){
        this.bultos.push(i);
      }
      console.log(this.bultos);
    }
  }
  printQr(){
    var printArea=document.getElementById(this.idComponent).innerHTML;
    this.printer.print(printArea, this.printerOption);
  }
}
