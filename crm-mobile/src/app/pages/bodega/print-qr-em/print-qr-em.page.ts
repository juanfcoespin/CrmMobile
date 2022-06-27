import { Component, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';

@Component({
  selector: 'app-print-qr-em',
  templateUrl: './print-qr-em.page.html',
  styleUrls: ['./print-qr-em.page.scss'],
})
export class PrintQrEMPage implements OnInit {

  constructor(
    private printer: Printer
  ) { }

  ngOnInit() {
  }
  printQr(){
    console.log('print');
    this.printer.print();
  }
  
}
