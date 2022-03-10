import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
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
  frmCurrentMedicamento: FormGroup;
  catalog: any;
  medicamentosResumen: any[]=[];
  editingMedicamento: boolean=false;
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
    this.initForms();
  }
  ngOnInit() {
    
  }
  initForms(){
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
      medicamentos: this.fb.array([])
    });
    this.frmCurrentMedicamento = this.getMedicamentoForm();
  }
  getMedicamentoForm(){
    return this.fb.group({
      id: null,
      codMedicamento: [null, Validators.required],
      paraQueUtilizo: [null, Validators.required],
      codViaAdministracion: [null, Validators.required],
    });
  }
  get medicamentos(){
    return this.frm.controls["medicamentos"] as FormArray;
  }
  get errorControl() {
    return this.frm.controls;
  }
  get seRegistroMedicamento(){
    return this.medicamentosResumen.length>0;
  }
  guardarMedicamento(){
    this.editingMedicamento=false;
    if(this.frmCurrentMedicamento.invalid){
      this.show('Por Favor registre los campos requeridos de medicamento!!');
      return
    }
    
    const medicamentoObj=this.frmCurrentMedicamento.value;
    let tmp=this.getMedicamentoForm();
    if(medicamentoObj.id){ //se edita
      tmp.patchValue(medicamentoObj);
      const id=this.medicamentos.value.findIndex(med=>med.id==medicamentoObj.id);
      this.frm.controls["medicamentos"][id]=tmp;
    }else{ //nuevo
        medicamentoObj.id=StringUtils.getUnicKey();
        
        tmp.patchValue(medicamentoObj);
        this.medicamentos.push(tmp);
        //this.setMedicamentoResumen(medicamentoObj);
    }
    console.log(this.frm.value);
    this.setMedicamentoResumen();
    //se limpia
    this.frmCurrentMedicamento.reset();
    
  }
  setMedicamentoResumen(){
    console.log(this.medicamentos.value);
    this.medicamentosResumen=[];
    this.medicamentos.value.forEach(med=>{
      this.medicamentosResumen.push({
        id: med.id,
        medicamento: this.getMedimentoById(med.codMedicamento),
        paraQueUtilizo: med.paraQueUtilizo,
        viaAdmnistracion: this.getViaAdministracionById(med.codViaAdministracion)
      });
    });
    console.log(this.medicamentosResumen);
  }
  getMedimentoById(id){
    const ms=this.catalog.medicamentosConLotes.find(m=>m.codArticulo==id);
    return ms.articulo;
  }
  getViaAdministracionById(id){
    const ms=this.catalog.viaAdministracion.find(m=>m.id==id);
    return ms.name;
  }
  editMedicamento(idMedicamento){
    const medObj=this.medicamentos.value.find(m=>m.id==idMedicamento);
    this.frmCurrentMedicamento.patchValue(medObj);
    this.editingMedicamento=true;
  }
  cancelar(){
    this.editingMedicamento=false;
    this.frmCurrentMedicamento.reset();
  }
  deleteMedicamento(idMedicamento){
    //this.frmCurrentMedicamento.patchValue(medicamento);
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
