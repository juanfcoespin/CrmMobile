import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { SocioNegocioServices } from 'src/app/services/socioNegocioServices';

@Component({
  selector: 'app-em-factura-reserva-compra',
  templateUrl: './em-factura-reserva-compra.page.html',
  styleUrls: ['./em-factura-reserva-compra.page.scss'],
})
export class EMFacturaReservaCompraPage extends BasePage implements OnInit {
  proveedores: any[]=[];
  facturasReserva: any[]=[];
  cargandoProveedores: boolean=false;
  cargandoFacturasReserva: boolean=false;
    
  constructor(
      ac:AlertController, 
      public snService: SocioNegocioServices, 
      private router: Router) {
      super(ac);
      this.setCatalogos();
  }
  ngOnInit() { }
  setCatalogos(){
    this.cargandoProveedores=true;
    this.snService.getProveedoresConFacturasReserva().subscribe(me=>{
      this.cargandoProveedores=false;
      if(me && me.error)
        this.show(me.Error);
      else{
        if(me && me.data && me.data.length==0)
          this.show("No existen proveedores con facturas de reserva pendientes de ingreso de mercancía!")
        this.proveedores=me.data;
        console.log(this.proveedores);
      }
    },error=>{
      console.log(error);
      this.cargandoProveedores=false;
      if(error && error.message)
        this.show(error.message);
    })
  }
  onProveedorSelected(proveedor, searchProveedor=null){
    console.log(proveedor);
  }
 
}
