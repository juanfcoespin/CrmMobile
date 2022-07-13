import { Component, Input, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { PrintServices } from 'src/app/services/printServices';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-print-qr-em',
  templateUrl: './print-qr-em.page.html',
  styleUrls: ['./print-qr-em.page.scss'],
})
export class PrintQrEMPage implements OnInit {
  @Input()
  data: any={};
  
  bultos: any[]=[];
  idComponent: string;
  _stringData: string=null;
  get stringData(): string {
    if(!this._stringData)
      this._stringData='http://app.jbp.com.ec/getInfoLote/'+this.data.Lote
    return this._stringData;
  }
  
  constructor(private printer: Printer, private printService: PrintServices) {
    this.idComponent=StringUtils.getUnicKey();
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
    this.printer.print(printArea);
    //this.printService.print('<b>hola</b><br>chao');
  }
  
}
