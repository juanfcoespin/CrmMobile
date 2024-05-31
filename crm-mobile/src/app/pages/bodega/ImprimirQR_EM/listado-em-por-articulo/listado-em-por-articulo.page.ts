import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { BasePage } from '../../../basePage';

@Component({
  selector: 'app-listado-em-por-articulo',
  templateUrl: './listado-em-por-articulo.page.html',
  styleUrls: ['./listado-em-por-articulo.page.scss'],
})
export class ListadoEmPorArticuloPage extends BasePage implements OnInit {
  cargandoArticulos:boolean;
  cargandoLotes:boolean;
  articulos:any[]=[];
  lotes:any[]=[];
  constructor(ac:AlertController, private bodegaService: BodegaServices) {
    super(ac);
    this.setCatalog();
  }

  ngOnInit() {
  }

  setCatalog(){
    this.cargandoArticulos=true;
    this.bodegaService.getArticulosConStock().subscribe(me=>{
      this.cargandoArticulos=false;
      if(me && me.Error)
        this.show(me.Error);
      if(me && me.Articulos)
        this.articulos=me.Articulos;
    }, error=>{
      this.cargandoArticulos=false;
      if(error && error.message)
        this.show(error.message);
      else
        this.show('Error al traer los articulos');
    });
  }
  onArticuloSelected(e, searchArticulo){
    this.lotes=[];
    console.log(e);
    if(e && e.CodArticulo){
      this.cargandoLotes=true;
      this.bodegaService.getLotesConStockByCodArticulo(e.CodArticulo).subscribe(me=>{
        this.cargandoLotes=false;
        if(me && me.Error){
          this.show(me.Error);
          return;
        }
        this.lotes=me.Lotes;
        console.log(this.lotes);
      },error=>{
        this.cargandoLotes=false;
        if(error && error.message)
            this.show(error.message);
        else
          this.show('Error al traer los lotes');
      })
    }
  }

}
