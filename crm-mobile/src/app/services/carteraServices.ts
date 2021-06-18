import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { StringUtils } from '../utils/stringUtils';
import { DocCarteraMsg } from '../msg/carteraMsg';
import { NotificationServices } from './notificationServices';
import { PagoMsg } from '../msg/PagoMsg';
import { CatalogServices } from './catalogServices';

enum eDocType{
    factura="Factura",
    notaCredito="Nota Credito",
}
@Injectable()
export class CarteraServices {
  constructor(
    private notificationService:NotificationServices,
    private catalogService: CatalogServices
  ){

  }
  private carteraClicked: Subject<any>=new Subject<any>();
  onCarteraClicked():Observable<any>{
    return this.carteraClicked.asObservable();
  }
  clickCartera(){
    this.carteraClicked.next();
  }
  getTotalSaldoVencido(cartera){
    let totalSaldoVencido=0;
    if(cartera){
      //las notas de credito llegan con signo negativo
      cartera.forEach(doc=>{
        totalSaldoVencido+=doc.SaldoVencido;
      });
    }
    return totalSaldoVencido;
  }
  mapCartera(cartera){
    let ms=[];
    cartera.forEach(c=>{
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
              let doc:DocCarteraMsg= new DocCarteraMsg();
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
              doc.tipoDocumento=c.TipoDocumento;
              doc = this.getCacheDocState(doc);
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
    //se habilita el primer registro
    if(ms && ms.length>0 && ms[0].docType=='Factura' && ms[0].ranges){
      let firstDoc=ms[0].ranges[0].docs[0];
      if(!firstDoc.isOnCache)
        firstDoc.habilitado=true;
    }
    return ms;
  }
  getCacheDocState(doc: DocCarteraMsg){
    if(this.notificationService.pagos){
      for(let pago of this.notificationService.pagos){
        //enableNexDocument
        if(pago.nextDocNum==doc.numDoc){
          doc.habilitado=true;
        }
        for(let cacheDoc of pago.facturasAPagar){
          if(doc.numDoc==cacheDoc.numDoc){
            cacheDoc.isOnCache=true;
            return cacheDoc;
          }
        }
      } 
    }
    return doc;
  }
  
  private existDocType(docType, matrix: any[]) {
    if(matrix.length==0)
        return false;
    for(let item of matrix){
        if(item.docType==docType)
        return true;
    }
    return false;
  }
  private existRange(range, matrix: any[]) {
      if(matrix.length==0)
          return false;
      for(let obj of matrix){
          if(obj.range==range)
          return true;
      }
      return false;
  }
  getCarteraByClient(cartera, idClient){
      return cartera.filter(c=>c.CodSocioNegocio==idClient);
  }
  getCarteraCatalog(){
    let carteraObj= this.catalogService.getCatalogObjByName('cartera');
    return carteraObj;
  }
}
