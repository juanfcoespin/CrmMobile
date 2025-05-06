import { Component, OnInit } from '@angular/core';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-mover-articulo-de-pesaje',
  templateUrl: './mover-articulo-de-pesaje.page.html',
  styleUrls: ['./mover-articulo-de-pesaje.page.scss'],
})
export class MoverArticuloDePesajePage extends BasePage implements OnInit {

  ms: any={};
  detalleLote: any={};
  
  constructor(private bodegaService: BodegaServices, public ac: AlertController) { 
    super(ac);
  }

  ngOnInit() {
  }
  loteArticuloChange(lote){
    this.detalleLote={};
    console.log(lote);
    this.bodegaService.getDetalleLotePesaje(lote).subscribe(me=>{
      console.log(me);
      if(!me)
        this.show("El lote "+lote+" no se encuentra en ninguna bodega de pesaje!!");
      else
          this.detalleLote=me;
    });
  }
  clearLote(){
    console.log('clear');
  }

}
