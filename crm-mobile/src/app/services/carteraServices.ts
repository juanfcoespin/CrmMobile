import { Observable, Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import { StringUtils } from '../utils/stringUtils';

enum eDocType{
    factura="Factura",
    notaCredito="Nota Credito",
}
export class CarteraServices {
   
    static getTotalSaldoVencido(cartera){
        let totalSaldoVencido=0;
        if(cartera){
          //notaCredito comes with - sign
          cartera.forEach(doc=>{
            totalSaldoVencido+=doc.SaldoVencido;
          });
        }
        return totalSaldoVencido;
      }
    static mapCartera(cartera){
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
                  doc.selected=false;
                  doc.habilitado=false;
                  doc.tipoDocumento=c.TipoDocumento;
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
        //obj.docs[0].habilitado=true; //se habilita el primer registro para poder seleccionarlo para el pago
        if(ms && ms.length>0 && ms[0].docType=='Factura' && ms[0].ranges){
          ms[0].ranges[0].docs[0].habilitado=true;
        }
        return ms;
      }
    private static existDocType(docType, matrix: any[]) {
      if(matrix.length==0)
          return false;
      for(let item of matrix){
          if(item.docType==docType)
          return true;
      }
      return false;
    }
    private static existRange(range, matrix: any[]) {
        if(matrix.length==0)
            return false;
        for(let obj of matrix){
            if(obj.range==range)
            return true;
        }
        return false;
    }
    static getCarteraByClient(cartera, idClient){
        return cartera.filter(c=>c.CodSocioNegocio==idClient);
    }
    static transform(value){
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
      
}
