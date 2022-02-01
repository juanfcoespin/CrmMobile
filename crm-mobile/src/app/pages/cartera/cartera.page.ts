import { Component, OnInit } from '@angular/core';
import { ClientServices } from 'src/app/services/clientServices';

import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import { CarteraServices } from 'src/app/services/carteraServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { Router } from '@angular/router';
import { NumberUtils } from 'src/app/utils/numberUtils';
import { PagoMsg } from 'src/app/msg/PagoMsg';
import { NotificationServices } from 'src/app/services/notificationServices';
import { StorageServices } from 'src/app/services/storageService';


@Component({
  selector: 'app-cartera',
  templateUrl: './cartera.page.html',
  styleUrls: ['./cartera.page.scss'],
})
export class CarteraPage extends BasePage implements OnInit {
  cartera: any[];
  carteraTotal: any[];
  carteraDate: string;
  totalSaldoVencido: number=0;
  porcentajesProntoPago: any[]=[];
  comunPorcentajesProntoPago: any[]=[];
  otrosPorcentajesProntoPago: any[]=[];
  docChecked: boolean=false;

  constructor(ac:AlertController, private catalogService: CatalogServices,
              public carteraService: CarteraServices, private storageService: StorageServices,
              private clientService: ClientServices, private pagoServices: PagoServices,
              public notificationService:NotificationServices, private route: Router) {
    super(ac);
    this.setCarteraCatalog();
    this.setCarteraByClient();
    this.clientService.onSelectedClient().subscribe(client=>{
      this.setCarteraByClient();
      if(this.pagoServices.pago && this.pagoServices.pago.CodCliente!=client.id)
        this.pagoServices.clearPago();
    });
    carteraService.onCarteraClicked().subscribe(()=>{
      this.setPago();
    });
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      console.log('cartera Updated');
      if(catalogName=='cartera'){
        this.setCarteraCatalog();
        this.setCarteraByClient();
      }
    });
    notificationService.onItemCacheSaved().subscribe(()=>{
      console.log('entro a map cartera por ns');
      this.setCarteraByClient();
    })
   }

  ngOnInit() {
    this.setPorcentajeProntoPago();
    this.setPago();
  }
  setPorcentajeProntoPago(){
    /*
     los que tienen el valor isCommon en true aparecen como radio buttons
     los otros en el combo para escogerse como otro valor
    */
    const maxAllowedPercentage=10;
    const porcentajesComunes=[0,5,10];
    for(let i=0; i<=maxAllowedPercentage; i++){
      this.porcentajesProntoPago.push({
        label: i + '%',
        value: i,
        isCommon: porcentajesComunes.includes(i)?true:false
      });
    }
    this.porcentajesProntoPago.push({
      label: 'Otro',
      value: -1,
      isCommon: true
    });
    this.comunPorcentajesProntoPago=this.porcentajesProntoPago.filter(p=> p.isCommon);
    this.otrosPorcentajesProntoPago=this.porcentajesProntoPago.filter(p=> !p.isCommon);
  }
  async setPago(){
    //para inicializar cartera con los pagos en cache si los hay
    let cachePagos= await this.storageService.prepareGetObject2('pagos');
    if(cachePagos){
      cachePagos.forEach(pago => {
        if(this.clientService.selectedClient.id==pago.CodCliente)
          this.pagoServices.pago=pago;
      });
    }
    if(!this.pagoServices.pago)
      this.pagoServices.pago=new PagoMsg();
  }
  setCarteraCatalog(){
    let carteraObj= this.carteraService.getCarteraCatalog();
    this.carteraTotal=carteraObj.data;
    this.carteraDate=carteraObj.date;
  }
  setCarteraByClient(){
    this.cartera=this.carteraService.getCarteraByClient(this.carteraTotal,this.clientService.selectedClient.id);
    //console.log(this.cartera);
    this.totalSaldoVencido=this.carteraService.getTotalSaldoVencido(this.cartera);
    this.mapCartera();
  }
  mapCartera(){
    //console.log(this.cartera);
    this.cartera=this.carteraService.mapCartera(this.cartera);
    //console.log(this.cartera);
  }
  showDocs(range){
    range.showDocs=!range.showDocs
  }
  transform(value){
    return NumberUtils.transform(value);
  }
  docChek(){
    //para que facturaChecked solo se dispare con el checkbox no al dar click en range
    this.docChecked=true;
  }
 
  facturaChecked(event, ranges, rangeIndex, docIndex, typeDocIndex){
    if(!this.docChecked) //cuando se da click en el rango por alguna rara razón entra a esta función
      return;
    this.docChecked=false;
    
    let document=ranges[rangeIndex].docs[docIndex];
    if(ranges.length==1 && ranges[0].docs.length==1){ //si solo hay un documento y un solo rango
      this.processPayDocument(document,null, null, document.selected);
      return;
    }
    let antDocument=this.getAntDocument(ranges, rangeIndex, docIndex);
    
    
    // si hay mas facturas en este rango (depende del docIndex)
    if(ranges[rangeIndex].docs.length>docIndex +1){
      let nextDocument=ranges[rangeIndex].docs[docIndex+1];
      this.processPayDocument(document, antDocument, nextDocument, document.selected);
    }
    else{
      //si hay otro rango
      if(ranges.length>rangeIndex + 1){
        let nextDocument=ranges[rangeIndex+1].docs[0];
        this.processPayDocument(document,antDocument, nextDocument, document.selected);
      }
    }
  }
  getAntDocument(ranges, rangeIndex, docIndex){
    let antDocument=null;
    if(docIndex>0)
      antDocument=ranges[rangeIndex].docs[docIndex-1];  
    else{
      if(docIndex==0 && rangeIndex>0){//si es el primer documento y existe un rango anterior
        let antRangeDocuments=ranges[rangeIndex-1].docs;
        antDocument=antRangeDocuments[antRangeDocuments.length-1];//el ultimo documento del anterior rango
      }
    }
    return antDocument;
  }
  
  processPayDocument(document, antDocument, nextDocument, selected){
    // para chequear o deschequear el siguiente documento
    if(nextDocument){
      this.pagoServices.pago.nextDocNum=nextDocument.numDoc;
      nextDocument.habilitado = selected;
    }
    if(antDocument)
      antDocument.habilitado = !selected; //para evitar que lo deseleccionen
    if(document.tipoDocumento== "Factura" || document.tipoDocumento== "Cheque Protestado"){
      if(selected){
        this.pagoServices.pago.facturasAPagar.push(document);
      }else{
        //quito la factura
        this.pagoServices.pago.facturasAPagar=this.pagoServices.pago.facturasAPagar.filter(doc=>doc!=document);
      }
    }
    //this.setTotalAPagar();
  }
  setTotalAPagar(){
    /*this.pagoServices.pago.totalAPagar=0;
    this.cartera.forEach(item=>{
      item.ranges.forEach(range => {
        range.docs.filter(doc=>doc.selected).forEach(fact => {
          this.pagoServices.pago.totalAPagar+=fact.toPayMasProntoPago;
        });
      });
    });
    if(this.pagoServices.pago.totalAPagar<0)
        this.pagoServices.pago.totalAPagar=0;*/
    //console.log(this.pagoServices.pago);
  }
  registrarPago(){
    this.route.navigateByUrl('tabs/pago');
  }
  porcentajePPChanged(){
    this.setTotalAPagar();
  }
}

