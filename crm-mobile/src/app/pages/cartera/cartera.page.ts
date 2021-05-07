import { Component, OnInit } from '@angular/core';
import { ClientServices } from 'src/app/services/clientServices';

import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StringUtils } from 'src/app/utils/stringUtils';
import { CarteraServices } from 'src/app/services/carteraServices';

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
  totalAPagar: number=0;
  facturasAPagar: any[]=[];
  rangeClicked: boolean=false;

  constructor(ac:AlertController, private catalogService: CatalogServices,
              private clientService: ClientServices) {
    super(ac);
    this.setCarteraCatalog();
    this.setCarteraByClient();
    this.clientService.onSelectedClient().subscribe(client=>{
      this.setCarteraByClient();
      this.totalAPagar=0;
    });
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      console.log('cartera Updated');
      if(catalogName=='cartera'){
        this.setCarteraCatalog();
        this.setCarteraByClient();
      }
    });
    clientService.onSelectedClient().subscribe(client=>{
      this.setCarteraByClient();
    });
   }

  ngOnInit() {
    console.log('initCartera');
  }
  setCarteraCatalog(){
    let carteraObj= this.catalogService.getCatalogObjByName('cartera');
    this.carteraTotal=carteraObj.data;
    this.carteraDate=carteraObj.date;
  }
  
  setCarteraByClient(){
    this.cartera=CarteraServices.getCarteraByClient(this.carteraTotal,
      this.clientService.selectedClient.id);
    this.totalSaldoVencido= CarteraServices.getTotalSaldoVencido(this.cartera);
    this.cartera=CarteraServices.mapCartera(this.cartera);
  }
  showDocs(range){
    range.showDocs=!range.showDocs
    this.rangeClicked=true;
  }
  transform(value){
    return CarteraServices.transform(value);
  }
  facturaChecked(ranges, rangeIndex, docIndex){
    // por alguna extraña razón cuando se da click en el rango de cartera entra a esta función
    //if(this.rangeClicked)
    //  return;
    // para chequear o deschequear el siguiente documento
    const documentSelected = ranges[rangeIndex].docs[docIndex].selected;
    
    // si hay mas facturas en este rango
    if(ranges[rangeIndex].docs.length>docIndex +1){
      let document=ranges[rangeIndex].docs[docIndex];
      let nextDocument=ranges[rangeIndex].docs[docIndex+1];
      this.processPayDocument(document, nextDocument, documentSelected);
    }
    else{
      //si hay otro rango
      if(ranges.length>rangeIndex + 1){
        let document=ranges[rangeIndex].docs[0];
        let nextDocument=ranges[rangeIndex+1].docs[0];
        this.processPayDocument(document, nextDocument, documentSelected);
      }
    }
  }

  processPayDocument(document, nextDocument, selected){
    nextDocument.habilitado = selected;
    if(document.tipoDocumento== "Factura"){
      if(selected){
        this.facturasAPagar.push(document);
        this.totalAPagar+=document.toPay;
      }else{
        this.facturasAPagar=this.facturasAPagar.filter(doc=>doc!=document);
        this.totalAPagar-=document.toPay;
      }
      if(this.totalAPagar<0)
        this.totalAPagar=0;
      console.log(this.facturasAPagar);
    }
  }
}

