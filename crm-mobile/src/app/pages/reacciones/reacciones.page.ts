import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';
import { NotificationServices } from 'src/app/services/notificationServices';
import { ReaccionServices } from 'src/app/services/reaccionServices';
import { NetworkServices } from 'src/app/services/networkServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { StringUtils } from 'src/app/utils/stringUtils';
import { CatalogServices } from 'src/app/services/catalogServices';
import { UserServices } from 'src/app/services/userServices';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reacciones',
  templateUrl: './reacciones.page.html',
  styleUrls: ['./reacciones.page.scss'],
})
export class ReaccionesPage extends BasePage implements OnInit {
  frm: FormGroup;
  requiereSincronizar: boolean=true;
  frmCurrentMedicamento: FormGroup;
  frmReacciones: FormGroup;
  frmCurrentInfoReaccion: FormGroup;
  catalog: any;
  catalogMessage: string;
  errorAlCargarCatalogos: boolean=false;
  busy:boolean;
  key: string;
  medicamentosResumen: any[]=[];
  infoReaccionesResumen: any[]=[];
  lotes: any[]=[];
  editingMedicamento: boolean=false;
  editingInfoReaccionAdversa: boolean=false;
  isSubmitted:boolean = false;
  isSubmittedMedicamento:boolean = false;
  fechaUsoCorrecta:boolean = false;
  fechaInicioReaccionCorrecta:boolean = true;
  fechaFinReaccionCorrecta:boolean = true;
  
  //Mensaje de error en validacion:
  errorFechaFinReaccion:string='La fecha fin debe ser menor a la fecha actual y mayor a la fecha de inicio de la reacción';
  errorFechaInicioReaccion:string='La fecha de inicio de la reacción debe ser menor a la fecha actual';

  get medicamentos(){
    return this.frm.controls["medicamentos"] as FormArray;
  }
  get informacionesReaccion(){
    return this.frm.controls["informacionesReaccion"] as FormArray;
  }
  get reacciones(){
    return this.frm.controls["reacciones"] as FormArray;
  }
  get errorControl() {
    return this.frm.controls;
  }
  get seRegistroMedicamento(){
    if(this.medicamentosResumen) 
      return this.medicamentosResumen.length>0;
    return false;
  }
  get seRegistroInfoReaccion(){
    return this.infoReaccionesResumen.length>0;
  }
  constructor(ac:AlertController, private fb: FormBuilder,
    private notificatioService: NotificationServices,
    public catalogService: CatalogServices,
    private userService: UserServices,
    
    private reaccionServices: ReaccionServices,
    public route: Router,) {
    super(ac);
    this.setCatalogSubscribers();
    this.catalog=catalogService.getCatalogByName('catalogReacciones');
    if(!this.catalog){
      /*
        Cuando se llama directamente a la pagina sin entrar por login,
        se requiere que se carguen los catálogos
      */
      this.cargarCatalogo();
      this.logLogin();
    }
    
    reaccionServices.onClearReaccion().subscribe(()=>{
      console.log("clear");
      this.loadEditingItem();
    });
    reaccionServices.onEditReaccion().subscribe(()=>{
      this.key=this.reaccionServices.reaccion.key;
      console.log("edit");
      console.log(this.frm.value);
      this.loadEditingItem();
    });
    this.initForms();
    if(this.reaccionServices.reaccion){
      this.key=this.reaccionServices.reaccion.key;
      this.loadEditingItem();
    }
  }
  ngOnInit() {}
  logLogin(){
    UserServices.logMe.appName='Fármaco Vigilancia';
    UserServices.logMe.userName='Usuario Público Farmaco Vigilancia';
    UserServices.logMe.Obs='Login';
    this.userService.log();
  }
  setCatalogSubscribers(){
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='catalogReacciones'){
        this.catalog=this.catalogService.getCatalogByName('catalogReacciones');
      }
    });
    this.catalogService.onSyncMessage().subscribe(msg=>{
      this.catalogMessage=msg;
    });
    this.catalogService.onErrorToSyncCatalog().subscribe(err=>{
      this.errorAlCargarCatalogos=true;
      this.busy=false;
      console.log(err);
      this.show(err);
    });
    this.catalogService.onCatalogLoaded().subscribe(()=>{
      this.catalog=this.catalogService.getCatalogByName('catalogReacciones');
      if(this.catalog){
        if(this.catalog.medicamentosConLotes && this.catalog.medicamentosConLotes.length>0){//para que soporte searchComboComponent
          this.catalog.medicamentosConLotes.forEach(m => m.name=m.articulo);
        }
        console.log(this.catalog);
        this.busy=false;
        this.initFrmReacciones();
      }
      
    })
  }
  cargarCatalogo(){
    /*
      llama directamente al servicio web de guardado
      no guarda de manera offline
    */
    this.catalogMessage="Cargando catalogos..."
    this.busy=true;
    this.catalogService.prepareCacheCatalogs('catalogReacciones');
    this.requiereSincronizar=false;
  }
  
  loadEditingItem(){
    this.clearForm();
    if(this.reaccionServices.reaccion){// si se esta editando un registro existente
      this.frm.patchValue(this.reaccionServices.reaccion);
      //se carga medicamentos
      if(this.reaccionServices.reaccion.medicamentos){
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
      //se carga información de reacciones
      if(this.reaccionServices.reaccion.informacionesReaccion){
        this.reaccionServices.reaccion.informacionesReaccion.forEach(i=>{
          const frmInfoReaccion=this.getInfoReaccionForm();
          frmInfoReaccion.patchValue(i);
          this.informacionesReaccion.push(frmInfoReaccion);
        })
        this.setInfoReaccionResumen();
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
      idRangoEdad: [null, Validators.required],
      pesoKg:[0, Validators.compose([
        Validators.min(1),
        Validators.max(200)
      ])],
      alturaCm: [0, Validators.compose([
        Validators.min(1),
        Validators.max(250)
      ])],
      idQuienPadecioReaccion: [null, Validators.required],
      padeceOtraEnfermedad: [null, Validators.required],
      otraEnfermedad:null,
      medicamentos: this.fb.array([]),
      reacciones: this.fb.array([]),
      informacionesReaccion: this.fb.array([]),
      notificador: [
        (this.userService.currentUser)?this.userService.currentUser.Nombre:null
        , Validators.required],
      notificadorMail: [
        (this.userService.currentUser)?this.userService.currentUser.correo:null
        , Validators.email],
      notificadorTelefono: null,
    });
    this.frmCurrentMedicamento = this.getMedicamentoForm();
    this.initFrmReacciones();
    this.frmCurrentInfoReaccion = this.getInfoReaccionForm();
  }
  getInfoReaccionForm(): FormGroup {
    return this.fb.group({
      id: null,
      sintomas: [null, Validators.required],
      fechaInicio: [null, Validators.required],
      fechaFin: null,
      idEstadoPersonaAfectada: [null, Validators.required],
      siguioTratamiento: [null, Validators.required],
      tratamiento:null,
    });
  }
  clearForm(){
    console.log("clearForm");
    this.frm.reset();
    this.medicamentos.clear()
    this.setMedicamentoResumen();

    this.reacciones.patchValue(this.catalog.reacciones);
    
    this.informacionesReaccion.clear();
    this.setInfoReaccionResumen();
    if(this.userService.currentUser){
      this.frm.controls["notificador"].patchValue(this.userService.currentUser.Nombre);
      this.frm.controls["notificadorMail"].patchValue(this.userService.currentUser.correo);
    }
    
  }
  initFrmReacciones() {
    if(this.catalog){
      this.catalog.reacciones.forEach(r=>{
        const frm=this.getReaccionForm();
        frm.patchValue(r);
        this.reacciones.push(frm);
      });
    }
  }
 
  getMedicamentoForm(){
    return this.fb.group({
      id: null,
      codMedicamento: [null], //esto se setea desde el searchCombo
      paraQueUtilizo: [null, Validators.required],
      posologia: [null, Validators.required],
      codViaAdministracion: [null, Validators.required],
      lote: [null],
      fechaVencimiento: [null],
      fechaUtilizacion:null,
      idQuePasoConMedicamento:[null, Validators.required],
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
  public currentMedicamento:any={};
  medicamentoValid(){
    if(!this.currentMedicamento.medicamento){
      this.show('Debe seleccionar el medicamento');
      return false;
    }
    return true;
  }
  guardarMedicamento(){
    if(!this.medicamentoValid())
      return;
    
    this.isSubmittedMedicamento=true;
    if(this.frmCurrentMedicamento.invalid || !this.fechaUsoCorrecta){
      this.show('Por Favor registre los campos requeridos de medicamento!!');
      return;
    }
    const medicamentoObj=this.frmCurrentMedicamento.value;

    if(medicamentoObj.id){ //se edita
      this.editMedicamentoObj(medicamentoObj);
    }else{ //nuevo
      this.newMedicamentoObj(medicamentoObj);
    }
    this.setMedicamentoResumen();
    this.cancelar(); //se limpia el formulario
    console.log(this.frmCurrentMedicamento.value);
  }
  newMedicamentoObj(medicamentoObj: any) {
    console.log(medicamentoObj);
    medicamentoObj.id = StringUtils.getUnicKey();
    medicamentoObj.codMedicamento = this.currentMedicamento.medicamento.codArticulo;
    let tmp=this.getMedicamentoForm();
    tmp.patchValue(medicamentoObj);
    this.medicamentos.push(tmp);
  }
  editMedicamentoObj(medicamentoObj) {
    console.log(medicamentoObj);
    let medArr = ObjectUtils.getObjectCopy(this.medicamentos.value);
    const id = medArr.findIndex(med => med.id == medicamentoObj.id);
    medicamentoObj.codMedicamento = this.currentMedicamento.medicamento.codArticulo;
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
        medicamento: this.currentMedicamento.medicamento.name,
        paraQueUtilizo: med.paraQueUtilizo,
        viaAdmnistracion: this.getViaAdministracionById(med.codViaAdministracion)
      });
      console.log(this.currentMedicamento);
      console.log(this.medicamentosResumen);
    });
    this.isSubmittedMedicamento=false;
  }
  
  getViaAdministracionById(id){
    const ms=this.catalog.viaAdministracion.find(m=>m.id==id);
    return ms.name;
  }
  editMedicamento(idMedicamento){//pone valores en el formulario previo edición
    const medObj=this.medicamentos.value.find(m=>m.id==idMedicamento);
    console.log(medObj);
    console.log(this.catalog.medicamentosConLotes);
    
    var tmp=this.catalog.medicamentosConLotes.find(m=>m.codArticulo==medObj.codMedicamento);
    console.log(tmp);
    this.currentMedicamento.medicamento=tmp;
    this.frmCurrentMedicamento.patchValue(medObj);
    this.editingMedicamento=true;
  }
  cancelar(){
    if(this.currentMedicamento)
      this.currentMedicamento.medicamento={};
    this.editingMedicamento=false;
    this.frmCurrentMedicamento.reset();
    this.lotes=[];
  }
  /**
   * Es el guardado general del objeto
   * @param ac objeto acordion de la vista
   */
  guardar(ac){
    this.isSubmitted = true;
    if(this.validForm(ac)){
      this.reaccionServices.reaccion=ObjectUtils.getObjectCopy(this.frm.value);
      this.reaccionServices.reaccion.key=
        (this.key)? this.key :StringUtils.getUnicKey(); //si se edita o es nuevo
      this.reaccionServices.reaccion.fechaRegistro=StringUtils.getCurrentDate();
      if(this.requiereSincronizar){
        this.notificatioService.saveItemOnCache(this.reaccionServices.reaccion, 'reacciones');
        this.clearForm();
      }else{//se guarda directamente en el servidor
        console.log(this.reaccionServices.reaccion);
        this.reaccionServices.saveReaccion().subscribe(resp=>{
          console.log(resp);
          if(resp && resp.length>0){
            const me=resp[0];
            if(me=="ok"){
              this.show("Se ha guardado correctamente su reporte");
              this.clearForm();
            }else
              this.show("Error: "+me);
          }
        })
      }
      this.isSubmitted=false;
      if(this.requiereSincronizar)
        this.route.navigateByUrl('tabs/notification');
    }
  }
  validForm(ac){
    if(!this.frm.valid){
      ac.value='paciente'; //abre el accordion en paciente
      this.show('Por Favor registre los campos requeridos!!');
      return false;
    }
    if(this.medicamentos.length==0){
      ac.value='medicamentos';
      this.show('Debe registrar al menos un medicamento!!');
      return false;
    }
    let reaccionesSeleccionadas=this.reacciones.value.find(r=>r.selected)
    if(!reaccionesSeleccionadas){
      ac.value='reacciones';
      this.show('Debe registrar al menos una reacción!!');
      return false;
    }
    if(this.informacionesReaccion.length==0){
      ac.value='informacionReaccion';
      this.show('Debe registrar al menos un registro de información asociada a la reacción!!');
      return false;
    }
    return true;
  }
  public cargandoLotes:boolean=false;
  onMedicamentoSelected(medicamento){
    //trae los lotes del servidor
    console.log(medicamento);
    if(medicamento && medicamento.codArticulo){
      this.cargandoLotes=true;
      this.reaccionServices.getLotesByCodArticulo(medicamento.codArticulo).subscribe(me=>{
        this.cargandoLotes=false;
        console.log(me);
        if(me){
          if(me.error){
            console.log(me.error);
            this.show(me.error);
          }
          if(me.length>0){
            this.lotes=me;      
          }
       }
      }, error=>{
        this.cargandoLotes=false;
        console.log(error);
        if(error.Message)
          this.show(error.Message);
      });
    if(medicamento && medicamento.lotes)//cuando se encera
      this.lotes=medicamento.lotes;
    }
    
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
    hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
    console.log('hoy',hoy);
    console.log(e.date);
    this.fechaUsoCorrecta = (e.date<hoy);
  }
  onQuePasoSelected(e, me){
    console.log(e.detail);
    console.log(me);
  }
  guardarInfoReaccionAdversa(){
    console.log(this.fechaFinReaccionCorrecta);
    if(!this.infoReaccionAdversaValid()){
      this.frmCurrentInfoReaccion.markAllAsTouched();
      return;
    }
      
    const obj=this.frmCurrentInfoReaccion.value;

    if(obj.id){ //se edita
      this.editInfoReaccionObj(obj);
    }else{ //nuevo
      this.newInfoReaccionObj(obj);
    }
    this.setInfoReaccionResumen();
    this.cancelarInfoReaccionAdversa(); //se limpia el formulario
  }
  infoReaccionAdversaValid(){
    if(!this.fechaFinReaccionCorrecta){
      this.show(this.errorFechaFinReaccion);
      return false;
    }
    if(!this.fechaInicioReaccionCorrecta){
      this.show(this.errorFechaInicioReaccion);
      return false;
    }
    if(this.frmCurrentInfoReaccion.invalid){
      this.show('Por Favor registre los campos requeridos de la información de la reacción!!');
      return false;
    }
    if(this.frmCurrentInfoReaccion.value.siguioTratamiento=='true'){
      if(!this.frmCurrentInfoReaccion.value.tratamiento){
        this.show('Si siguió un tratamiento por favor indique cual');
        return false;
      }
    }
    return true;
  }
  setInfoReaccionResumen() {
    this.infoReaccionesResumen=[];
    this.informacionesReaccion.value.forEach(obj=>{
      this.infoReaccionesResumen.push({
        id: obj.id,
        sintomas: obj.sintomas,
        fechaInicio: obj.fechaInicio,
        estadoActual: this.getEstadoActualById(obj.idEstadoPersonaAfectada)
      });
    });
  }
  getEstadoActualById(id){
    this.catalog.estadoPersonaAfectada
    const ms=this.catalog.estadoPersonaAfectada.find(m=>m.id==id);
    return ms.name;
  }
  cancelarInfoReaccionAdversa(){
    this.editingInfoReaccionAdversa=false;
    this.frmCurrentInfoReaccion.reset();
    this.fechaFinReaccionCorrecta=true; //para que no aparezca el mensaje de error y permita agregar
  }
  newInfoReaccionObj(obj: any) {
    obj.id = StringUtils.getUnicKey();
    let tmp=this.getInfoReaccionForm();
    tmp.patchValue(obj);
    this.informacionesReaccion.push(tmp);
  }
  editInfoReaccionObj(obj) {
    let arr = ObjectUtils.getObjectCopy(this.informacionesReaccion.value);
    const id = arr.findIndex(o => o.id == obj.id);
    arr[id] = obj;
    console.log(arr);
    console.log(obj);
    this.frm.controls["informacionesReaccion"].patchValue(arr);

  }
  deleteInfoReaccionObj(idInfoReaccion){
    const id = this.informacionesReaccion.value.findIndex(o => o.id == idInfoReaccion);
    this.informacionesReaccion.removeAt(id);
    this.setInfoReaccionResumen();
    this.cancelarInfoReaccionAdversa();
    console.log(this.frm.value);
  }
  editInfoReaccion(id){

    const obj=this.informacionesReaccion.value.find(o=>o.id==id);
    console.log(obj);
    this.frmCurrentInfoReaccion.patchValue(obj);
    this.fechaFinReaccionCorrecta=true;
    console.log(this.frmCurrentInfoReaccion.value);
    this.editingInfoReaccionAdversa=true;
  }
  fechaInicioReaccionChange(e){
    var hoy=new Date();
    hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
    this.fechaInicioReaccionCorrecta = (e.date<hoy);
  }
  fechaFinReaccionChange(e){
    if(!e.dateValue){//la fecha fin no es requerida
      this.fechaFinReaccionCorrecta =true;
      return;
    }
    var hoy=new Date();
    hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
    const fechaInicio=this.frmCurrentInfoReaccion.value.fechaInicio;
    const fechaFin=e.date;
    this.fechaFinReaccionCorrecta = (fechaFin<hoy) && (fechaInicio<=e.dateValue);
    console.log('fechaCorrecta', this.fechaFinReaccionCorrecta);
    console.log('hoy', hoy);
    console.log('inicio', fechaInicio);
    console.log('fin',fechaFin);    
    console.log(e);
  }
}
