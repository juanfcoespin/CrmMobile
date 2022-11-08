import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { isThisSecond } from 'date-fns';
import { BasePage } from 'src/app/pages/basePage';
import { HeaderServices } from 'src/app/services/headerServices';
import { SolicitudTrasladoServices } from 'src/app/services/solicitudTrasladoService';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { PickingLoteComponent } from './picking-lote/picking-lote.component';

@Component({
  selector: 'app-procesar-picking-produccion',
  templateUrl: './procesar-picking-produccion.page.html',
  styleUrls: ['./procesar-picking-produccion.page.scss'],
})
export class ProcesarPickingProduccionPage extends BasePage implements OnInit {
  st:any={};
  message = 'This modal example';
  cargandoLotes: boolean=false;
  constructor(ac:AlertController, headerService: HeaderServices,
    private modalCtrl: ModalController,
    private stService:SolicitudTrasladoServices) {
    super(ac);
    headerService.onPageChanged().subscribe(title=>{
      if(title=='/tabs/procesarPickingProduccion'){
        this.st= ObjectUtils.getObjectCopy(SolicitudTrasladoServices.currentST);
        this.cargarLotes();
      }
    })
  }
  ngOnInit() {}
  cargarLotes(){
    if(this.st.Id){
      this.cargandoLotes=true;
      this.stService.getComponetesConLotesById(this.st.Id).subscribe(componentes=>{
        if(componentes && componentes.length>0){ //solo si hay lotes se los carga
          console.log(componentes);
          this.st.Componentes=componentes;
          console.log(this.st);
        }
        this.cargandoLotes=false;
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
  async fraccionar(componente) {
    const modal = await this.modalCtrl.create({
      component: PickingLoteComponent,
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      this.message = 'Hello, ${data}!';
      console.log(this.message);
      console.log(data);
      componente.cantEnviada = data;
      console.log(componente);
    }
  }
}
