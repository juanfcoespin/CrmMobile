import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { NotificationServices } from 'src/app/services/notificationServices';
import { ReaccionServices } from 'src/app/services/reaccionServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { CatalogServices } from 'src/app/services/catalogServices';
import { concatAll } from 'rxjs/operators';

@Component({
  selector: 'app-reacciones',
  templateUrl: './reacciones.page.html',
  styleUrls: ['./reacciones.page.scss'],
})
export class ReaccionesPage extends BasePage implements OnInit {
  frm: FormGroup;
  frmCurrentMedicamento: FormGroup;
  frmReacciones: FormGroup;
  frmInfoReaccion: FormGroup;
  catalog: any;
  key: string;
  medicamentosResumen: any[]=[];
  lotes: any[]=[];
  editingMedicamento: boolean=false;
  isSubmitted:boolean = false;
  isSubmittedMedicamento:boolean = false;
  fechaUsoCorrecta:boolean = false;
  get medicamentos(){
    return this.frm.controls["medicamentos"] as FormArray;
  }
  get reacciones(){
    return this.frm.controls["reacciones"] as FormArray;
  }
  get errorControl() {
    return this.frm.controls;
  }
  get seRegistroMedicamento(){
    return this.medicamentosResumen.length>0;
  }
  constructor(ac:AlertController, private fb: FormBuilder,
    private notificatioService: NotificationServices,
    private catalogService: CatalogServices,
    private reaccionServices: ReaccionServices) {
    super(ac);
    this.catalog=catalogService.getCatalogByName('catalogReacciones');
    catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogReacciones'){
        this.catalog=catalogService.getCatalogByName('catalogReacciones');
      }
    });
    reaccionServices.onClearReaccion().subscribe(()=>{
      console.log("clear");
      this.loadEditingItem();
    });
    reaccionServices.onEditReaccion().subscribe(()=>{
      this.key=this.reaccionServices.reaccion.key;
      console.log("edit");
      this.loadEditingItem();
    });
    this.initForms();
  }
  ngOnInit() {}
  loadEditingItem(){
    console.log(this.reaccionServices.reaccion);
    if(this.reaccionServices.reaccion){// si se esta editando un registro existente
      this.frm.patchValue(this.reaccionServices.reaccion);
      //se carga medicamentos
      if(this.reaccionServices.reaccion.reacciones){
        this.reaccionServices.reaccion.medicamentos.forEach(m=>{
          const frmMedicamento=this.getMedicamentoForm();
          frmMedicamento.patchValue(m);
          this.medicamentos.push(frmMedicamento);
        })
        this.setMedicamentoResumen();
      }
      //se cargan reacciones
      if(this.reaccionServices.reaccion.reacciones){
        this.reacciones.patchValue(this.reaccionServices.reaccion.reacciones);
      }
    }else{
      this.clearForm();
    }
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
      reacciones: this.fb.array([]),
    });
    this.frmCurrentMedicamento = this.getMedicamentoForm();
    this.initFrmReacciones();
    this.frmInfoReaccion = this.getInfoReaccionForm();
  }
  getInfoReaccionForm(): FormGroup {
    return this.fb.group({
      id: null,
      sintomas: [null, Validators.required],
      fechaInicio: null,
      fechaFin: null,
      siguioTratamiento: false,
    });
  }
  clearForm(){
    this.frm.reset();
    this.medicamentos.clear()
    this.setMedicamentoResumen();
    this.reacciones.patchValue(this.catalog.reacciones);
  }
  initFrmReacciones() {
    this.catalog.reacciones.forEach(r=>{
      const frm=this.getReaccionForm();
      frm.patchValue(r);
      this.reacciones.push(frm);
    });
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
  getReaccionForm(){
    return this.fb.group({
      id: null,
      name: null,
      selected: false
    })
  }

  guardarMedicamento(){
    this.isSubmittedMedicamento=true;
    if(this.frmCurrentMedicamento.invalid || !this.fechaUsoCorrecta){
      this.show('Por Favor registre los campos requeridos de medicamento!!');
      return
    }
    const medicamentoObj=this.frmCurrentMedicamento.value;

    if(medicamentoObj.id){ //se edita
      this.editMedicamentoObj(medicamentoObj);
    }else{ //nuevo
      this.newMedicamentoObj(medicamentoObj);
    }
    this.setMedicamentoResumen();
    this.cancelar(); //se limpia el formulario
    console.log(this.frm.value);
  }
  newMedicamentoObj(medicamentoObj: any) {
    medicamentoObj.id = StringUtils.getUnicKey();
    let tmp=this.getMedicamentoForm();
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
    this.lotes=[];
  }
  guardar(){//es el guardado general del objeto
    this.isSubmitted = true;
    if(!this.frm.valid)
      this.show('Por Favor registre los campos requeridos!!');
    //else{
      
      this.reaccionServices.reaccion=ObjectUtils.getObjectCopy(this.frm.value);
      this.reaccionServices.reaccion.key=
        (this.key)? this.key :StringUtils.getUnicKey(); //si se edita o es nuevo
      this.reaccionServices.reaccion.fechaRegistro=StringUtils.getCurrentDate();
      console.log(this.reaccionServices.reaccion);
      this.notificatioService.saveItemOnCache(this.reaccionServices.reaccion, 'reacciones');
      this.clearForm();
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
}
