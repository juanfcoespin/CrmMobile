import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { ReaccionesMsg } from 'src/app/msg/regReaccionesMsg';
import { BasePage } from '../basePage';



@Component({
  selector: 'app-reacciones',
  templateUrl: './reacciones.page.html',
  styleUrls: ['./reacciones.page.scss'],
})
export class ReaccionesPage extends BasePage implements OnInit {
  frm: FormGroup;
  isSubmitted:boolean = false;
  constructor(ac:AlertController, private fb: FormBuilder) { 
    super(ac);
    this.frm = this.fb.group({
      nombres: [null, Validators.required],
      apellidos: [null, Validators.required],
      sexo: [null, Validators.required],
    });
  }
  ngOnInit() {
  }
  get errorControl() {
    return this.frm.controls;
  }
  guardarReaccion(){
    this.isSubmitted = true;
    if(!this.frm.valid)
      this.show('Por Favor registre los campos requeridos!!');
    console.log(this.frm.value);
  }

}
