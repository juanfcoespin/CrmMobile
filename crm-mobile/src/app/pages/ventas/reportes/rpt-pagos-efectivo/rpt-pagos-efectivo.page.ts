import { Component, OnInit } from '@angular/core';
import { VendedorServices } from 'src/app/services/vendedorNegocioServices';

@Component({
  selector: 'app-rpt-pagos-efectivo',
  templateUrl: './rpt-pagos-efectivo.page.html',
  styleUrls: ['./rpt-pagos-efectivo.page.scss'],
})
export class RptPagosEfectivoPage implements OnInit {
  pagosEfectivo: any[]=[];
  constructor(private vendedorService: VendedorServices) { 
    this.vendedorService.getPagosEfectivo().subscribe(resp=>{
      console.log(resp);
      this.pagosEfectivo=resp;
    });

  }

  ngOnInit() {
    
  }

}
