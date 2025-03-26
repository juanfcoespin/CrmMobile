import { Component, OnInit } from '@angular/core';
import { ClientServices } from 'src/app/services/clientServices';

import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import { CarteraServices } from 'src/app/services/carteraServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { Router } from '@angular/router';
import { NumberUtils } from 'src/app/utils/numberUtils';
import { NotificationServices } from 'src/app/services/notificationServices';
import { StorageServices } from 'src/app/services/storageService';
import { HeaderServices } from 'src/app/services/headerServices';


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
  facturasAPagar: any[]=[];
  docChecked: boolean=false;
  totalAPagar:number=0;

  constructor(ac:AlertController, private catalogService: CatalogServices,
              public carteraService: CarteraServices, private storageService: StorageServices,
              public clientService: ClientServices, public pagoServices: PagoServices,
              public notificationService:NotificationServices, private route: Router,
              private headerService:HeaderServices
            ) {
    super(ac);
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/cartera'){
        this.encerar();
        this.setCarteraByClient();
      }
    });
    this.setCarteraCatalog();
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
  encerar(){
    this.facturasAPagar=[]; //encero las facturas a pagar cada que se cambia de usuario
    this.totalAPagar=0;
  }
  setPorcentajeProntoPago(){
    /*
     los que tienen el valor isCommon en true aparecen como radio buttons
     los otros en el combo para escogerse como otro valor
    */
    const maxAllowedPercentage=10;
    const porcentajesComunes=[5,10];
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
        if(this.clientService.selectedClient.id==pago.CodCliente){
          //this.pagoServices.pago=pago;
        }
      });
    }
  }
  habilitar(doc){
    console.log(doc);
    if(!doc.comentarioCobroPorExcepcion){
      if(doc.verComentarioCobroPorExcepcion){
        this.show("Debe registrar un comentario de cobro por excepción para habilitar la factura!!");
        return;
      }
      doc.verComentarioCobroPorExcepcion=true;
      return;
    }
    doc.habilitado=true;
  }
  setCarteraCatalog(){
    let carteraObj= this.carteraService.getCarteraCatalog();
    this.carteraTotal=carteraObj.data;
    this.carteraDate=carteraObj.date;
  }
  setCarteraByClient(){
    console.log('Entro a cartera de cliente!!');
    
    this.mapCartera();
  }
  verProntoPago(doc){
    console.log(doc);
    return true;

  }
  mapCartera(){
    //this.quitarPagosPorSincronizar();
    //ordena cartera por tipo de documento y rango
    this.cartera=this.carteraService.getCarteraByClient(this.carteraTotal,this.clientService.selectedClient.id);
    //console.log(this.cartera);
    this.cartera=this.carteraService.mapCartera(this.cartera);
    console.log(this.cartera);
    this.totalSaldoVencido=this.carteraService.getTotalSaldoVencido(this.cartera);
  }
  /*quitarPagosPorSincronizar(){
    this.notificationService.updateCartera(this.notificationService.pagos, false);
    console.log(this.notificationService.pagos);
  }*/
  showDocs(range){
    range.showDocs=!range.showDocs
  }
  transform(value){
    return NumberUtils.transform(value);
  }
  docChek(doc){
    console.log(doc);
    //para que facturaChecked solo se dispare con el checkbox no al dar click en range
    this.docChecked=true;
  }
  setTotalAPagar(docActual=null){
    var tmpTotalAPagar=PagoServices.getTotalAPagar(this.facturasAPagar);
    console.log(docActual);
    if(docActual && docActual.toPayMasProntoPago<=0){
      this.show("Debe seleccionar otro porcentaje!!, el resultado final a pagar es un valor negativo: "+docActual.toPayMasProntoPago);
      return;
    }
    this.totalAPagar=tmpTotalAPagar;
    
  }
  facturaChecked(event, ranges, rangeIndex, docIndex, typeDocIndex, rango){
    
    if(!this.docChecked){ //cuando se da click en el rango por alguna rara razón entra a esta función
      console.log("entro check factura");
      return;
    } 
    this.docChecked=false;
    let document=ranges[rangeIndex].docs[docIndex];
    //solo se puede registrar el pronto pago si la fecha de cobro es hasta 60 días
    document.verProntoPago=(rango && rango.range && (
      rango.range.includes('30')||rango.range.includes('31')
      ||rango.range.includes('60')||rango.range.toLowerCase().includes('corriente'))
    );
    console.log(rango);
    console.log(document);
    if(ranges.length==1 && ranges[0].docs.length==1){ //si solo hay un documento y un solo rango
      console.log("si solo hay un documento y un solo rango");
      this.processPayDocument(document,null, null, document.selected);
      return;
    }
    let antDocument=this.getAntDocument(ranges, rangeIndex, docIndex);
    // si hay mas facturas en este rango (depende del docIndex)
    if(ranges[rangeIndex].docs.length>docIndex +1){
      console.log("si hay mas facturas en este rango (depende del docIndex)");
      let nextDocument=ranges[rangeIndex].docs[docIndex+1];
      this.processPayDocument(document, antDocument, nextDocument, document.selected);
    }
    else{
      console.log("si hay otro rango");
      //si hay otro rango
      if(ranges.length>rangeIndex + 1){
        console.log('checkPoint');
        let nextDocument=ranges[rangeIndex+1].docs[0];
        this.processPayDocument(document,antDocument, nextDocument, document.selected);
      }
      //si no hay mas documentos despues del seleccionado
      if(ranges.length==rangeIndex + 1){
        console.log('si no hay mas documentos despues del seleccionado');
        this.processPayDocument(document,antDocument, null, document.selected);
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
      nextDocument.habilitado = selected;
    }
    if(antDocument)
      antDocument.habilitado = !selected; //para evitar que lo deseleccionen
    if(document.tipoDocumento== "Factura" || document.tipoDocumento== "Cheque Protestado"){
      if(selected){
        this.facturasAPagar.push(document);
      }else{
        //quito la factura
        this.facturasAPagar=this.facturasAPagar.filter(doc=>doc.numDoc!=document.numDoc);
      }
    }
    PagoServices.facturasAPagar=this.facturasAPagar;
    this.setTotalAPagar();
  }
  registrarPago(){
    if(this.valid())
      this.route.navigateByUrl('tabs/pago');
  }
  valid(){
    for(let fact of this.facturasAPagar)
      if(fact.toPayMasProntoPago<=0){
        this.show("Debe seleccionar otro porcentaje de descuento pronto pago en la factura:"+fact.numDoc+"!!, el resultado final a pagar es un valor negativo: "+fact.toPayMasProntoPago);
        return false;
      }
        
    return true;
  }
}

