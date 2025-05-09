import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { SolicitudTrasladoServices } from 'src/app/services/solicitudTrasladoService';
import { BasePage } from '../../basePage';
import { ObjectUtils } from 'src/app/utils/objectUtils';

@Component({
  selector: 'app-picking-produccion',
  templateUrl: './picking-produccion.page.html',
  styleUrls: ['./picking-produccion.page.scss'],
})
export class PickingProduccionPage extends BasePage implements OnInit {
  filtro={};
  procesando: boolean=false;
  sts: any[];
  numSts: number=0;

  constructor(ac:AlertController, private stService: SolicitudTrasladoServices, private route: Router) {
    super(ac);
    //cuando se finaliza el picking
    this.stService.onTransferirComponentesCompleated().subscribe(p=>{
      console.log('actualizar lista de OFs!!');
      this.getSt_OfLiberadas(true);
    });
   }

  ngOnInit() {
  }

  getSt_OfLiberadas(despuesDeTrasnsferir=false){
    this.numSts=0;
    this.procesando=true;
    this.stService.getSts_OfLiberadas(this.filtro).subscribe(sts=>{
      this.sts=sts;
      //console.log(this.sts);
      this.numSts=this.sts.length;
      this.procesando=false;
      if(!despuesDeTrasnsferir && this.numSts==0)
        this.show("No se ha encontrado ninguna solicitud de traslado asociada a OF Liberadas con los criterios seleccionados!!");
    }, error=>{
      if(error){
        console.log(error);
        this.show(error.message);
        this.procesando=false;
      }
    })
  }
  procesarPicking(st){
    SolicitudTrasladoServices.currentST=ObjectUtils.getObjectCopy(st);
    //console.log(st);
    //console.log(SolicitudTrasladoServices.currentST);
    this.route.navigateByUrl('tabs/procesarPickingProduccion');
  }

}
