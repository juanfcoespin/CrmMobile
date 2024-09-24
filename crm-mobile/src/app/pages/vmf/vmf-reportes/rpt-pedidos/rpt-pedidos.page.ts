import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { error } from 'console';
import { BasePage } from 'src/app/pages/basePage';
import { HeaderServices } from 'src/app/services/headerServices';
import { PedidoServices } from 'src/app/services/pedidoServices';

@Component({
  selector: 'app-rpt-pedidos',
  templateUrl: './rpt-pedidos.page.html',
  styleUrls: ['./rpt-pedidos.page.scss'],
})
export class RptPedidosPage extends BasePage implements OnInit {
  pedidos:any[];
  procesando:boolean;
  filtroAplicado:any={};
  mostrarFiltro:boolean;

  constructor(ac:AlertController, private headerService:HeaderServices, private pedidoService:PedidoServices) {
    super(ac);
    this.headerService.onPageChanged().subscribe(pageUrl=>{
      if(pageUrl=='/tabs/rptPedidos'){
        if(PedidoServices.filtroReporte){
          this.filtroAplicado=PedidoServices.filtroReporte;
          this.procesando=true;
          pedidoService.getPedidos(PedidoServices.filtroReporte).subscribe(me=>{
            this.procesando=false;
            this.mostrarFiltro=true;
            if(me.error)
              this.show(me.error);
            else{
              PedidoServices.filtroReporte=null;
              this.pedidos=me;
              console.log(me);
            }
          }, error=>{
            this.procesando=false;
            if(error && error.message)
              this.show(error.message);
            else
              this.show('No hay como conectarse con el servidor!!')
          });
        }
      }
    });
  }

  ngOnInit() {
  }

}
