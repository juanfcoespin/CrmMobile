import { Component, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { BodegaServices } from 'src/app/services/bodegaServices';

@Component({
  selector: 'app-print-qr-em',
  templateUrl: './print-qr-em.page.html',
  styleUrls: ['./print-qr-em.page.scss'],
})
export class PrintQrEMPage implements OnInit {
  data: any;
  get stringData(): string {
    return JSON.stringify(this.data);
  }
  
  constructor(
    private printer: Printer
  ) { 
    /*this.data={
      "CodArticulo": '100001141',
      "Articulo": 'ACEITE DE EUCALIPTO ACEITE DE EUCALIPTO ACEITE DE EUCALIPTO',
      "Fabricante": 'AGRIPAC',
      "Lote": 'Lote a',
      "FechaFabricacion": '2022-01-25',
      "FechaVencimiento": '2024-01-25'
    };*/
    this.data=BodegaServices.currentQrEM;
  }

  ngOnInit() {}
  printQr(){
    this.printer.print();
  }
  
}
