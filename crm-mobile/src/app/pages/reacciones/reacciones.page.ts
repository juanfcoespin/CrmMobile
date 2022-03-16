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
import { parseISO, toDate } from 'date-fns';
import { getWeekYearWithOptions } from 'date-fns/fp';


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
  lotes: any[]=[];
  editingMedicamento: boolean=false;
  isSubmitted:boolean = false;
  isSubmittedMedicamento:boolean = false;
  fechaUsoCorrecta:boolean = false;
  reaccionesReportadas:number[]=[];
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
    reaccionServices.onClearReaccion().subscribe(()=>{
      this.loadEditingItem();
    });
    this.initForms();
    this.loadEditingItem();
    
  }

  ngOnInit() {
    
  }
  loadEditingItem(){
    if(this.reaccionServices.reaccion){// si se esta editando un registro existente
      this.frm.patchValue(this.reaccionServices.reaccion);
      this.reaccionServices.reaccion.medicamentos.forEach(m=>{
        const frmMedicamento=this.getMedicamentoForm();
        frmMedicamento.patchValue(m);
        this.medicamentos.push(frmMedicamento);
      })
    }else{
      this.frm.reset();
      this.medicamentos.clear()
    }
    this.setMedicamentoResumen();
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
      medicamentos: this.fb.array([]),
    });
    this.frmCurrentMedicamento = this.getMedicamentoForm();
  }
  getMedicamentoForm(){
    return this.fb.group({
      id: null,
      codMedicamento: [null, Validators.required],
      paraQueUtilizo: [null, Validators.required],
      posologia: [null, Validators.required],
      codViaAdministracion: [null, Validators.required],
      lote: [null, Validators.required],
      fechaVencimiento: [null, Validators.required],
      fechaUtilizacion:null,
      quePasoConMedicamento:[null, Validators.required],
      cuandoDejoUsar:null,
      haVueltoReaccion:null,
      cantidadFrecuencia:null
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
    console.log(this.frmCurrentMedicamento.value);
    this.isSubmittedMedicamento=true;
    if(this.frmCurrentMedicamento.invalid || !this.fechaUsoCorrecta){
      this.show('Por Favor registre los campos requeridos de medicamento!!');
      return
    }
    const medicamentoObj=this.frmCurrentMedicamento.value;
    let tmp=this.getMedicamentoForm();
    if(medicamentoObj.id){ //se edita
      this.editMedicamentoObj(medicamentoObj);
    }else{ //nuevo
      this.newMedicamentoObj(medicamentoObj, tmp);
    }
    this.setMedicamentoResumen();
    this.cancelar(); //se limpia el formulario
  }
  newMedicamentoObj(medicamentoObj: any, tmp: FormGroup) {
    medicamentoObj.id = StringUtils.getUnicKey();
    tmp.patchValue(medicamentoObj);
    this.medicamentos.push(tmp);
  }
  editMedicamentoObj(medicamentoObj) {
    let medArr = ObjectUtils.getObjectCopy(this.medicamentos.value);
    const id = medArr.findIndex(med => med.id == medicamentoObj.id);
    medArr[id] = medicamentoObj;
    this.frm.controls["medicamentos"].patchValue(medArr);
  }
  deleteMedicamento(idMedicamento){
    const id = this.medicamentos.value.findIndex(med => med.id == idMedicamento);
    this.medicamentos.removeAt(id);
    this.setMedicamentoResumen();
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
    this.isSubmittedMedicamento=false;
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
    console.log(this.frmCurrentMedicamento.value);
    this.lotes=[];
  }
  guardar(){
    
    this.isSubmitted = true;
    if(!this.frm.valid)
      this.show('Por Favor registre los campos requeridos!!');
    //else{
      this.reaccionServices.reaccion=ObjectUtils.getObjectCopy(this.frm.value);
      this.reaccionServices.reaccion.reaccionesReportadas=this.reaccionesReportadas;
      this.reaccionServices.reaccion.key=StringUtils.getUnicKey();
      this.reaccionServices.reaccion.fechaRegistro=StringUtils.getCurrentDate();
      console.log(this.reaccionServices.reaccion);
      this.notificatioService.saveItemOnCache(this.reaccionServices.reaccion, 'reacciones');
    //}
  }
  onMedicamentoSelected(e){
    if(!e.detail.value)
      return;
    this.lotes=[];
    const codArticulo=e.detail.value;
    this.lotes=this.catalog.medicamentosConLotes.find(m=>m.codArticulo==codArticulo).lotes;
  }
  onLoteSelected(e){
    if(!e.detail.value)
      return;
    const loteValue=e.detail.value;
    const lote=this.lotes.find(l=>l.lote==loteValue);
    this.frmCurrentMedicamento.controls["fechaVencimiento"].patchValue(lote.fechaVen);
  }
  dateChange(e){
    var hoy=new Date();
    hoy.setHours(0, 0, 0, 0); //para no traer la hora y que bloque la fecha actual
    this.fechaUsoCorrecta = (e.date<hoy);
  }
  onQuePasoSelected(e, me){
    console.log(e.detail);
    console.log(me);
  }
  onReaccionCkecked(checked, idReaccion){
    console.log(checked);
    console.log(idReaccion);
    if(checked)
      this.reaccionesReportadas.push(idReaccion);
    else{
      this.reaccionesReportadas=this.reaccionesReportadas.filter(r=>r!=idReaccion);
    }
    console.log(this.reaccionesReportadas); 
  }
}
