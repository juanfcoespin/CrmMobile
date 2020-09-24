import { Component, OnInit } from '@angular/core';
import { ClientServices } from 'src/app/services/clientServices';

import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';
import { StringUtils } from 'src/app/utils/stringUtils';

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
   }

  ngOnInit() {
    
  }
  setCarteraCatalog(){
    let carteraObj= this.catalogService.getCatalogObjByName('cartera');
    this.carteraTotal=carteraObj.data;
    this.carteraDate=carteraObj.date;
  }
  transform(value){
    //fx(1094345) -> 10.943.45
    let me= StringUtils.setThousandSeparator(value);
    //fx(10.943.45) -> 10.943,45
    let matrix=me.split('.');
    let ms='';
    let i=0;
    matrix.forEach(item=>{
      if(i>0)
        ms+=(item.length==2) ? ',' : '.';
      ms+=item;
      i++;
    });
    
    return ms;
  }
  setCarteraByClient(){
    this.cartera=this.carteraTotal.filter(c=>c.CodSocioNegocio==this.clientService.selectedClient.id)
    this.setTotalSaldoVencido();
    this.mapCartera();  
    
  }
  
  mapCartera(){
    let ms=[];
    this.cartera.forEach(c=>{
      if(!this.existDocType(c.TipoDocumento,ms)){
        let item:any={};
        item.docType=c.TipoDocumento;
        item.ranges=[];
        ms.push(item);
      }
      ms.forEach(item=>{
        if(item.docType==c.TipoDocumento){
          if(!this.existRange(c.RangoDiasVencido, item.ranges)){
            let r:any={};
            r.range=c.RangoDiasVencido;
            r.totalRange=0;
            r.docs=[];
            r.showDocs=(c.TipoDocumento=='Nota Credito');
            item.ranges.push(r);
          }
          item.ranges.forEach(obj=>{
            if(obj.range==c.RangoDiasVencido){
              let doc:any ={};
              if(c.TipoDocumento==eDocType.factura){
                obj.totalRange+=c.SaldoVencido
              }
              if(c.TipoDocumento==eDocType.notaCredito){
                obj.totalRange+=c.TotalDocumento
              }
              doc.total=c.TotalDocumento;
              doc.toPay=c.SaldoVencido;
              doc.numDoc=c.NumFolio;
              doc.date=c.FechaDocumento;
              doc.dueDate=c.FechaVencimiento;
              obj.docs.push(doc);
              obj.docs= obj.docs.sort((a,b)=>{ //sort docs by numDoc
                if(a.numDoc>b.numDoc)
                  return 1;
                return -1;
              });
            }
          })
        }
      });
    });
    this.cartera=ms;
  }
  existRange(range, matrix: any[]) {
    if(matrix.length==0)
      return false;
    for(let obj of matrix){
      if(obj.range==range)
        return true;
    }
    return false;
  }
  existDocType(docType, matrix: any[]) {
    if(matrix.length==0)
      return false;
    for(let item of matrix){
      if(item.docType==docType)
        return true;
    }
    return false;
  }
  setTotalSaldoVencido(){
    this.totalSaldoVencido=0;
    if(this.cartera){
      this.cartera.forEach(doc=>{
        if(doc.TipoDocumento==eDocType.factura)
          this.totalSaldoVencido+=doc.SaldoVencido;
        if(doc.TipoDocumento==eDocType.notaCredito) //notaCredito comes with - sign
          this.totalSaldoVencido+=doc.TotalDocumento;
      });
    }
  }
  showDocs(range){
    range.showDocs=!range.showDocs
  }

}
enum eDocType{
  factura="Factura",
  notaCredito="Nota Credito",
}
