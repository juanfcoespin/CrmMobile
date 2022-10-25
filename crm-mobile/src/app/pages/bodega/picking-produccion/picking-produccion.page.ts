import { Component, OnInit } from '@angular/core';
import { SolicitudTrasladoServices } from 'src/app/services/solicitudTrasladoService';

@Component({
  selector: 'app-picking-produccion',
  templateUrl: './picking-produccion.page.html',
  styleUrls: ['./picking-produccion.page.scss'],
})
export class PickingProduccionPage implements OnInit {

  procesando: boolean=false;
  sts: any[];
  numSts: number=0;

  constructor(private stService: SolicitudTrasladoServices) { }

  ngOnInit() {
  }

  getSt_OfLiberadas(){
    this.numSts=0;
    this.procesando=true;
    this.stService.getSts_OfLiberadas().subscribe(sts=>{
      console.log(sts);
      this.sts=sts;
      this.numSts=this.sts.length;
      this.procesando=false;
    })

  }

}
