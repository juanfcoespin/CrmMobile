import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { ReaccionesMsg } from 'src/app/msg/regReaccionesMsg';
import { BasePage } from '../basePage';
import catalogo from '../../../assets/catalogos';

@Component({
  selector: 'app-reacciones',
  templateUrl: './reacciones.page.html',
  styleUrls: ['./reacciones.page.scss'],
})
export class ReaccionesPage extends BasePage implements OnInit {
  frm: FormGroup;
  catalog: any;
  isSubmitted:boolean = false;
  constructor(ac:AlertController, private fb: FormBuilder) { 
    super(ac);
    this.frm = this.fb.group({
      nombres: [null, Validators.required],
      apellidos: [null, Validators.required],
      sexo: [null, Validators.required],
      rangoEdad: [null, Validators.required],
      pesoKg:[0, Validators.compose([
        Validators.min(0),
        Validators.max(200)
      ])],
      alturaCm: [0, Validators.compose([
        Validators.min(0),
        Validators.max(250)
      ])],
      quienPadecioReaccion: [null, Validators.required],
      padeceOtraEnfermedad: null,
    });
  }
  ngOnInit() {
    this.catalog=catalogo;
    console.log(this.catalog);
  }
  get errorControl() {
    return this.frm.controls;
  }
  guardarReaccion(){
    this.isSubmitted = true;
    if(!this.frm.valid)
      this.show('Por Favor registre los campos requeridos!!');
    console.log(this.frm.value);
    console.log(this.frm.controls.pesoKg.errors);
  }

}
