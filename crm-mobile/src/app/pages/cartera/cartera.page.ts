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
  constructor(ac:AlertController, private catalogService: CatalogServices,
              private clientService: ClientServices) {
    super(ac);
    this.setCarteraCatalog();
    this.setCarteraByClient();
    this.clientService.onSelectedClient().subscribe(client=>this.setCarteraByClient());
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
  }
  transform(value){
    return CarteraServices.transform(value);
  }
  facturaChecked(ranges, rangeIndex, docIndex){
    if(ranges[rangeIndex].docs[docIndex].selected){
      // si hay mas facturas en este rango
      if(ranges[rangeIndex].docs.length>docIndex +1)
        ranges[rangeIndex].docs[docIndex+1].habilitado=true;
      else{
        //si hay otro rango
        if(ranges.length>rangeIndex + 1){
          ranges[rangeIndex+1].docs[0].habilitado=true;
        }

      }
    }
  }
}
// enum eDocType{
//   factura="Factura",
//   notaCredito="Nota Credito",
// }
