import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { isThisSecond } from 'date-fns';
import { TouchSequence } from 'selenium-webdriver';
import { BasePage } from 'src/app/pages/basePage';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { PickingServices } from 'src/app/services/pickingServices';
import { SolicitudTrasladoServices } from 'src/app/services/solicitudTrasladoService';
import { UserServices } from 'src/app/services/userServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { PickingLoteComponent } from './picking-lote/picking-lote.component';

@Component({
  selector: 'app-procesar-picking-produccion',
  templateUrl: './procesar-picking-produccion.page.html',
  styleUrls: ['./procesar-picking-produccion.page.scss'],
})
export class ProcesarPickingProduccionPage extends BasePage implements OnInit {
  st:any={};
  cargandoLotes: boolean=false;
  transfiriendo: boolean=false;
  readyToTransfer: boolean=false;
  constructor(ac:AlertController, headerService: HeaderServices,
    private modalCtrl: ModalController,
    private userService: UserServices,
    private bodegaService: BodegaServices,
    private stService:SolicitudTrasladoServices) {
    super(ac);
    headerService.onPageChanged().subscribe(title=>{
      if(title=='/tabs/procesarPickingProduccion'){
        this.st= ObjectUtils.getObjectCopy(SolicitudTrasladoServices.currentST);
        //console.log(this.st);
        this.cargarLotes();
      }
    })
  }
  ngOnInit() {}
  cargarLotes(){
    if(this.st.Id){
      this.cargandoLotes=true;
      this.stService.getComponetesConLotesById(this.st.Id).subscribe(componentes=>{
        this.cargandoLotes=false;
        if(componentes && componentes.length>0){ //solo si hay lotes se los carga
          this.st.Componentes=componentes;
        }
      }, error=>{
          if(error){
            console.log(error);
            this.show(error.message);
          }
          this.cargandoLotes=false;
        }
      );
    }
  }
  async transferir(componente) {
    PickingServices.currentComponent=componente;
    const modal = await this.modalCtrl.create({
      component: PickingLoteComponent,
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      componente=data;
      console.log(componente);
      this.isReadyToTransfer();
    }
  }
  isReadyToTransfer(){
    this.readyToTransfer=true;
    this.st.Componentes.forEach(c => {
      if(!c.cantidadEnviada)
        this.readyToTransfer=false;
    });
  }
  valid(){
    var seleccionadoAlMenosUnLoteYUbicacion=false;
    this.st.Componentes.forEach(c=>{
      if(c.loteSeleccionado && c.ubicacionSeleccionada)
        seleccionadoAlMenosUnLoteYUbicacion=true;
    });
    if(!seleccionadoAlMenosUnLoteYUbicacion){
      this.show("Debe hacer el picking de al menos un componente!!");
      return false;
    }
    return true;
  }
  transferirTodo(){
    console.log(this.st);
    if(!this.valid())
      return;
    this.st.Responsable=this.userService.currentUser.Nombre;
    
    this.transfiriendo=true;
    this.bodegaService.transferirFromST(this.st).subscribe(me=>{
      this.transfiriendo=false;
      if(me){ 
        let msg='';
        if(me.Error){
          msg="Error: "+me.Error;
          this.show(msg);
          this.userService.log(msg);
        }else{
          this.readyToTransfer=false;
          this.stService.setTransferirComponentesCompleated(); //actualiza las ofs pendientes de picking
          msg="Transferencia Exitosa ver en SAP registro TS Num: "+me.DocNum;
          this.show(msg);
          this.userService.log(msg);
          this.cargarLotes();
        }
      }else{
        this.show("ups... algo salió mal");
      }
    },error=>{
      this.transfiriendo=false;
      this.show(error.message);
    });
  }
}
