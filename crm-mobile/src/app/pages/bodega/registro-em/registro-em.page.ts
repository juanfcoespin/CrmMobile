import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { link } from 'fs';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { BasePage } from '../../basePage';

@Component({
  selector: 'app-registro-em',
  templateUrl: './registro-em.page.html',
  styleUrls: ['./registro-em.page.scss'],
})
export class RegistroEMPage extends BasePage implements OnInit {
  pedido: any;
  asignacionLote:any;
  editingAL: boolean=false;
  constructor(ac: AlertController, private headerService: HeaderServices) {
    super(ac);
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/registroEm'){
        this.iniciarPedido();
      }
    }); 
    this.iniciarPedido()
  }
  iniciarPedido(){
    this.pedido=BodegaServices.currentPedido;
    this.pedido.Lineas.forEach(l => {
      l.id=StringUtils.getUnicKey();
      //se inicializan los lotes
      l.AsignacionesLote=[];
    });
    this.asignacionLote={};
  }
  ngOnInit() {}
  registrarEnSap(){
    console.log(this.pedido);
  }
  guardarAsignacionLote(id){
    this.pedido.Lineas.forEach(l=>{
      if(l.id==id){ // si corresponde al articulo a editarse
        let esNuevo=false;
        if(!this.asignacionLote.id){
          esNuevo=true;
          this.asignacionLote.id=StringUtils.getUnicKey();
        }
        let obj=ObjectUtils.getObjectCopy(this.asignacionLote);
        l.CantidadPendiente-=obj.Cantidad;
        if(esNuevo)        
          l.AsignacionesLote.push(obj);
        else{
          l.AsignacionesLote.forEach(al=>{
            if(al.id==obj.id){
              al=obj;
              this.editingAL=false;
            }
          });
        }
        this.asignacionLote={};
      }
    });
    console.log(this.pedido);
  }
  cancelar(){
    this.editingAL=false;
    this.asignacionLote={};
  }
  editAsignacionLote(idAsignacionLote){
    this.editingAL=true;
    this.pedido.Lineas.forEach(l => {
     l.AsignacionesLote.forEach(al => {
       if(al.id==idAsignacionLote)
        this.asignacionLote=al;
     });
    });
  }
  deleteAsignacionLote(id){

  }
}
