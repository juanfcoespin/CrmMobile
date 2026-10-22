import { Component, Input, OnInit } from '@angular/core';
import { Printer, PrintOptions } from '@awesome-cordova-plugins/printer/ngx';
import { AlertController, AngularDelegate } from '@ionic/angular';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';
import * as htmlToImage from 'html-to-image';
import { HeaderServices } from 'src/app/services/headerServices';
import { ConfigServices } from 'src/app/services/configServices';
import { BodegaServices } from 'src/app/services/bodegaServices';

@Component({
  selector: 'app-print-qr-em',
  templateUrl: './print-qr-em.page.html',
  styleUrls: ['./print-qr-em.page.scss'],
})
export class PrintQrEMPage extends BasePage implements OnInit {
  @Input()
  data: any = {};
  printerOption: PrintOptions = {};
  bultos: any[] = [];
  imgBultos: any[] = []; // para poner en número de bulto
  base64Img: any;
  idComponent: string;
  stringData: string = null;
  cargandoVistaPrevia: boolean = false;
  textoBtn: string = 'Imprimir QR(s)';
  altoEtiqueta: number;
  anchoEtiqueta: number;
  paddingTop: number;
  paddingLeft: number;
  //numEtiquetasPorPagina:number=200;

  pageStart = 0;
  records = 200;
  saldoEnCaja = 0;

  constructor(ac: AlertController, private printer: Printer, private configService: ConfigServices) {
    super(ac);
    this.idComponent = StringUtils.getUnicKey();
    this.configService.onEtiquetaConfigSetted().subscribe(localConfig => {
      this.cuadrarEtiqueta(localConfig);
    })
    this.cuadrarEtiqueta(ConfigServices.localConfig);
    this.setPrinterOption();
  }
  next() {
    this.pageStart += this.records;
  }

  prev() {
    this.pageStart -= this.records;
  }
  cuadrarEtiqueta(localConfig) {
    console.log('cuadrando etiqueta');
    console.log(localConfig);
    if (localConfig && localConfig.etiqueta) {
      this.anchoEtiqueta = localConfig.etiqueta.ancho;
      this.altoEtiqueta = localConfig.etiqueta.alto;
      this.paddingTop = localConfig.etiqueta.top;
      this.paddingLeft = localConfig.etiqueta.left;
    }
  }
  setPrinterOption() {
    this.printerOption.monochrome = true;
    this.printerOption.orientation = 'landscape'; //horizontal
    this.printerOption.autoFit = false;
    this.printerOption.margin = false;
  }

  ngOnInit() {
    if (this.data) {
      if (this.data.Lote) {
        this.stringData = ConfigUtils.getUrlFromEndPointName('urlConsultaLoteArticulo') + this.data.Lote;
      }
      if (this.data.CodArticulo)
        this.stringData += '&codArticulo=' + this.data.CodArticulo;
      console.log(this.stringData);
      let cantBultos = this.data.Bultos;
      if (this.data.EsPT && this.data.CantidadPT) {
        let cantBultosCalculada = this.data.Cantidad / this.data.CantidadPT; //la cantidad existente para la cantidad que biene en cada caja
        const valorEnteroCantBultosCalculada = parseInt(cantBultosCalculada.toString());

        let factorSaldoEnCaja = cantBultosCalculada - valorEnteroCantBultosCalculada;
        if (factorSaldoEnCaja > 0)
          this.saldoEnCaja = Math.round(this.data.CantidadPT * factorSaldoEnCaja); //el saldo en cantidad de artículos del último bulto
        if (cantBultosCalculada > valorEnteroCantBultosCalculada)
          cantBultos = valorEnteroCantBultosCalculada + 1;
        this.data.Bultos = cantBultos;
      }
      if (cantBultos == 0) {
        cantBultos = 1;
        this.data.Bultos = 1;
      }
      for (let i = 1; i <= cantBultos; i++) {
        this.bultos.push(i);
      }
    }
  }

  generateImageDataQr() {
    this.cargandoVistaPrevia = true;
    var node = document.getElementById('image-section' + this.idComponent);
    console.log(node);
    if (!this.base64Img) {
      htmlToImage.toPng(node).then(dataUrl => {
        this.base64Img = dataUrl;
        this.cargandoVistaPrevia = false;
      }).catch(error => {
        console.error('error en la generacion de la imagen base64', error);
      });
    }
    this.generateImgBultos();
  }
  async generateImgBultos() {
    try {
      if (this.imgBultos.length == 0) {
        this.cargandoVistaPrevia = true;
        const cantBultos = this.data.Bultos;
        console.log(cantBultos);
        var node = document.getElementById(this.idComponent + 'Tmp');
        for (let i = 1; i <= cantBultos; i++) {
          var cantidad = 0;
          if (!this.data.EsPT) //para materia prima
            cantidad = this.data.Cantidad;
          else {
            cantidad = (i == cantBultos) ? this.saldoEnCaja : this.data.CantidadPT;
          }
          var strHtml = "<b>Cant.: </b>" + cantidad + " " + this.data.UnidadMedida + ", <b>Bulto</b>: " + i + " de " + cantBultos;
          node.innerHTML = strHtml;
          var base64Img = await htmlToImage.toPng(node);
          this.imgBultos.push(base64Img);
        }
        node.style.display = 'none';
        this.cargandoVistaPrevia = false;
      }
    } catch (error) {
      console.log(error);
      this.cargandoVistaPrevia = false;
    }

  }
  delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  printQr() {
    const printArea = document.getElementById(this.idComponent).innerHTML;
    this.printer.print(printArea, this.printerOption);
  }
}
