import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PrintServices } from 'src/app/services/printServices';

@Component({
  selector: 'app-printer',
  templateUrl: './printer.page.html',
  styleUrls: ['./printer.page.scss'],
})
export class PrinterPage implements OnInit {

  public data:string='';
  constructor(private printService:PrintServices) {
   
    this.printService.onPrint().subscribe(html=>{
      this.data=html;
      console.log(this.data);
    });
  }
  ngOnInit() {
    //this.data='tmp: <b>hola</b>';
  }
   
}
