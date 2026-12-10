import { Component, Input, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { PickingServices } from 'src/app/services/pickingServices';

@Component({
  selector: 'app-campania-ofs-modal',
  templateUrl: './campania-ofs-modal.component.html',
  styleUrls: ['./campania-ofs-modal.component.scss'],
})
export class CampaniaOfsModalComponent extends BasePage implements OnInit {
  @Input() campania: any;
  ofs: any[] = [];
  cargando: boolean = false;

  constructor(
    ac: AlertController,
    private modalCtrl: ModalController,
    private pickingService: PickingServices
  ) {
    super(ac);
  }

  ngOnInit() {
    this.cargarOfs();
  }

  /**
   * Consulta las órdenes de fabricación vinculadas a la campaña seleccionada.
   */
  cargarOfs() {
    if (!this.campania || !this.campania.ID) {
      return;
    }
    this.cargando = true;
    this.pickingService.getOfsByCampania(this.campania.ID).subscribe(
      resp => {
        this.cargando = false;
        if (resp && resp.error) {
          this.show(resp.error);
          return;
        }
        this.ofs = Array.isArray(resp) ? resp : [];
      },
      error => {
        this.cargando = false;
        console.log(error);
        this.show((error && error.message) ? error.message : 'Error al cargar las OFs de la campaña');
      }
    );
  }

  cerrar() {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  procesarPicking() {
    this.modalCtrl.dismiss({ campania: this.campania, ofs: this.ofs }, 'procesar');
  }
}
