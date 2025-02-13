import { Component, OnInit } from '@angular/core';
import { PagoServices } from 'src/app/services/pagoServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import * as htmlToImage from 'html-to-image';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { UserServices } from 'src/app/services/userServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { ConfigServices } from 'src/app/services/configServices';

@Component({
  selector: 'app-print-recibo',
  templateUrl: './print-recibo.page.html',
  styleUrls: ['./print-recibo.page.scss'],
})
export class PrintReciboPage implements OnInit {
  cargandoVistaPrevia: boolean=false;
  base64Img:string;
  vendedor:string;
  numRecibo: string;
  printerOption: PrintOptions={};
  pago: any={};
  imgWidth:string;
  
  constructor(public pagoService: PagoServices,
     private printer: Printer,
     private userService: UserServices,
     private configService:ConfigServices) { 
    if(this.userService.currentUser && this.userService.currentUser.Nombre)
      this.vendedor= this.userService.currentUser.Nombre;
    this.configService.onEtiquetaConfigSetted().subscribe(localConfig=>{
      this.cuadrarEtiqueta(localConfig);
    })
    this.cuadrarEtiqueta(ConfigServices.localConfig);
  }

  ngOnInit() {
    this.pagoService.onPrintRecibo().subscribe(pago=>{
      this.pago=pago;
      this.base64Img=null;
      this.iniciar();  
    });
  }
  cuadrarEtiqueta(localConfig){
    if(localConfig && localConfig.etiqueta){
      const anchoEtiqueta=localConfig.etiqueta.ancho;
      this.imgWidth=anchoEtiqueta+'px';
    }
  }
  iniciar(){
    this.base64Img=null;
  }
 
  generateImageData(){
    this.cargandoVistaPrevia=true;
    var node=document.getElementById('printHtmlArea');
    htmlToImage.toPng(node).then(dataUrl=> {
      this.base64Img=dataUrl;
      const imgRecibo=document.getElementById("imgRecibo") as HTMLImageElement;
      imgRecibo.style.width=this.imgWidth;
      this.delay(500).then(()=>{ //por tiempos de procesamiento la ultima etiqueta no se carga sin esto
        this.print();
        this.cargandoVistaPrevia=false;
        console.log('cargandoVistaPrevia',this.cargandoVistaPrevia);
      });
    }).catch(error=> {
      console.error('error en la generacion de la imagen base64', error);
    });
  }
  async print(){
    const printArea=document.getElementById("printImgArea").innerHTML;
    await this.printer.print(printArea,this.printerOption);
    this.base64Img=null;
  }

  delay(ms: number) {
    return new Promise( resolve => setTimeout(resolve, ms) );
  }

}
