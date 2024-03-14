import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { RepresentanteServices } from 'src/app/services/representanteServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-registro-vm',
  templateUrl: './registro-vm.page.html',
  styleUrls: ['./registro-vm.page.scss'],
})
export class RegistroVMPage extends BasePage implements OnInit {
  
  currentVisita:any;
  currentArticulo:any={};
  inventario:any[];
  articulos: any[]=[];
  editando:boolean;
  constructor(ac: AlertController, 
    public representanteService: RepresentanteServices,
    public catalogService:CatalogServices ) {
    super(ac);
    this.representanteService.onCurrentVisitaSet().subscribe(me=>{
      this.currentVisita=me;
      this.currentVisita.lineas=[];
      this.currentArticulo={};
    });
  }

  ngOnInit() {
    this.inventario = this.catalogService.getCatalogByName('inventario');
    this.extraerArticulosDeInventario();
    //console.log(this.inventario);
  }
  extraerArticulosDeInventario(){
    if(this.inventario && this.inventario.length>0){
      this.inventario.forEach(item=>{
        this.articulos.push({
          id: item.idArticulo,
          name: item.articulo + ' ('+item.cantidad+' Und)',
          stock: item.cantidad,
        });
      });
    };
  }
  guardarArticulo(){
    if(!this.articuloValido())
      return;
    let linea = ObjectUtils.getObjectCopy(this.currentArticulo);
    if(!linea.id){ //inserción
      linea.id=StringUtils.getUnicKey();
      this.currentVisita.lineas.push(linea);
    }else{//actualizacion
      var index=this.currentVisita.lineas.findIndex(l=>l.id==linea.id);
      this.currentVisita.lineas[index]=linea;
    } 
    this.cancelar();
  }
  onArticuloChange(e){
    this.editando=true;
  }
  cancelar(){
    this.currentArticulo={};
    this.currentArticulo.articulo={};
    this.currentArticulo.articulo.name=null;
    this.editando=false;
  }
  articuloValido(){
    if(!this.currentArticulo.articulo){
      this.show('Debe seleccionar el artículo a agregarse!!');
      return false;
    }
    if(!this.currentArticulo.cantidad || this.currentArticulo.cantidad<=0){
      this.show('Debe ingresar una cantidad válida');
      return false;
    }
    const stock = this.currentArticulo.articulo.stock;
    if(this.currentArticulo.cantidad > stock){
      this.show('La cantidad registrada es superior al stock existente de '+stock+' Und.!!');
      return false;
    } 
    if(this.existeArticulo()){
      this.show('Ya está registrado el artículo. Si desea puede modificar la cantidad registrada!!');
      return false;
    }
    return true;
  }
  existeArticulo(){
    if(this.editando)
      return false;
    for(let l of this.currentVisita.lineas){
      if(this.currentArticulo.articulo.id === l.articulo.id)
        return true;
    }
    return false;
  }
  edit(linea){
    this.currentArticulo=linea;
    this.editando=true;
  }
  deseaBorrar(linea){

  }
  guardar(){
    console.log(this.currentVisita);
  }

}
