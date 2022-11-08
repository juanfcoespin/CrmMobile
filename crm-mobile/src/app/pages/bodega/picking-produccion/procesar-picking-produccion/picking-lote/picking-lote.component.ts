import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-picking-lote',
  templateUrl: './picking-lote.component.html',
  styleUrls: ['./picking-lote.component.scss'],
})
export class PickingLoteComponent{
  cantidad: number;
  constructor(private modalCtrl: ModalController) { }

  cancel() {
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    console.log(this.cantidad);
    return this.modalCtrl.dismiss(this.cantidad, 'confirm');
  }
  check(){
    console.log(this.cantidad)
  }
}
