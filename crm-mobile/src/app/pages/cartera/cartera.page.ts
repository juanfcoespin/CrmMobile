import { Component, OnInit } from '@angular/core';
import { CarteraServices } from 'src/app/services/carteraServices';
import { ClientServices } from 'src/app/services/clientServices';
import { typeWithParameters } from '@angular/compiler/src/render3/util';

@Component({
  selector: 'app-cartera',
  templateUrl: './cartera.page.html',
  styleUrls: ['./cartera.page.scss'],
})
export class CarteraPage implements OnInit {
  busy: boolean=true;
  cartera: any[];
  carteraTotal: any[];
  totalSaldoVencido: number=0;
  constructor(private carteraService: CarteraServices, private clientService: ClientServices) {
    this.carteraService.onCatalogArrived().subscribe(cartera=>{
      this.busy=false;
      if(cartera){
        this.carteraTotal=cartera;
        this.setCarteraByClient();
      }
    });
    this.clientService.onSelectedClient().subscribe(client=>this.setCarteraByClient());
    this.carteraService.prepareToGetCatalog();
   }

  ngOnInit() {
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
        if(doc.TipoDocumento==eDocType.notaCredito)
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
