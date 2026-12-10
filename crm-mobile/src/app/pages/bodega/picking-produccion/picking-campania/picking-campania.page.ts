import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { PickingServices } from 'src/app/services/pickingServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { CampaniaOfsModalComponent } from '../campania-ofs-modal/campania-ofs-modal.component';

@Component({
  selector: 'app-picking-campania',
  templateUrl: './picking-campania.page.html',
  styleUrls: ['./picking-campania.page.scss'],
})
export class PickingCampaniaPage extends BasePage implements OnInit {
  campanias: any[] = [];
  cargandoCampanias: boolean = false;

  constructor(
    ac: AlertController,
    private pickingService: PickingServices,
    private modalCtrl: ModalController,
    private route: Router
  ) {
    super(ac);
  }

  ngOnInit() {
    this.getCampanias();
  }

  ionViewWillEnter() {
    this.getCampanias();
  }

  /**
   * Obtiene el listado completo de campañas activas desde el servicio.
   */
  getCampanias() {
    if (this.cargandoCampanias) {
      return;
    }
    this.cargandoCampanias = true;
    this.pickingService.getCampanias().subscribe(
      resp => {
        this.cargandoCampanias = false;
        if (resp && resp.error) {
          this.show(resp.error);
          return;
        }
        this.campanias = Array.isArray(resp) ? resp : [];
      },
      error => {
        this.cargandoCampanias = false;
        console.log(error);
        this.show((error && error.message) ? error.message : 'Error al cargar las campañas');
      }
    );
  }

  /**
   * Abre el modal con el resumen de OFs de la campaña seleccionada y navega a procesarPickingCampania.
   */
  async seleccionarCampania(campania: any) {
    const modal = await this.modalCtrl.create({
      component: CampaniaOfsModalComponent,
      componentProps: { campania }
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === 'procesar' && data) {
      PickingServices.currentCampania = ObjectUtils.getObjectCopy(data.campania);
      PickingServices.currentCampaniaOfs = ObjectUtils.getObjectCopy(data.ofs || []);
      this.route.navigateByUrl('tabs/procesarPickingCampania');
    }
  }
}
