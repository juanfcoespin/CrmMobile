import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { ReaccionesMsg } from 'src/app/msg/regReaccionesMsg';
import { BasePage } from '../basePage';
import { NotificationServices } from 'src/app/services/notificationServices';
import { ReaccionServices } from 'src/app/services/reaccionServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-reacciones',
  templateUrl: './reacciones.page.html',
  styleUrls: ['./reacciones.page.scss'],
})
export class ReaccionesPage extends BasePage implements OnInit {
  frm: FormGroup;
  catalog: any;
  isSubmitted:boolean = false;
  constructor(ac:AlertController, private fb: FormBuilder, 
    private notificatioService: NotificationServices, 
    private catalogService: CatalogServices,
    private reaccionServices: ReaccionServices) { 
    super(ac);
    this.catalog=catalogService.getCatalogByName('catalogReacciones');
    console.log(this.catalog);
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogReacciones'){
        this.catalog=catalogService.getCatalogByName('catalogReacciones');
        console.log(this.catalog);
      }
    });
    this.initForm();
  }
  ngOnInit() {
    
  }
  initForm(){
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
      padeceOtraEnfermedad: false,
      otraEnfermedad:null,
    });
  }
  get errorControl() {
    return this.frm.controls;
  }
  guardarReaccion(){
    console.log(this.frm.value);
    this.isSubmitted = true;
    if(!this.frm.valid)
      this.show('Por Favor registre los campos requeridos!!');
    else{
      this.reaccionServices.reaccion=ObjectUtils.getObjectCopy(this.frm.value);
      this.reaccionServices.reaccion.key=StringUtils.getUnicKey();
      this.reaccionServices.reaccion.fechaRegistro=StringUtils.getCurrentDate();
      //this.notificatioService.saveItemOnCache(this.reaccionServices.reaccion, 'reacciones');
    }
  }
}
