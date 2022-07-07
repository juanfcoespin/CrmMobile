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

  ngOnInit() {}
  printQr(){
    var printArea=document.getElementById(this.idComponent);
    this.printService.print(printArea.innerHTML);
  }
  
}
