import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-pedido',
  templateUrl: './pedido.page.html',
  styleUrls: ['./pedido.page.scss'],
})
export class PedidoPage implements OnInit {

  current:any={};
  distribuidores:any[]=[];
  farmacias:any[]=[];
  constructor(private catalogService:CatalogServices) { 
    this.setCatalogos();
  }

  ngOnInit() {
  }

  setCatalogos() {
    this.distribuidores = this.catalogService.getCatalogByName('distribuidores');
    this.farmacias = this.catalogService.getCatalogByName('farmacias');
  }
  guardar(){
    console.log(this.current);
  }

}
