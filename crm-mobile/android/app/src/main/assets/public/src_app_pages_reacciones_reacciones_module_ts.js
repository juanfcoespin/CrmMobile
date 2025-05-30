"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_reacciones_reacciones_module_ts"],{

/***/ 21078:
/*!***************************************************************!*\
  !*** ./src/app/pages/reacciones/reacciones-routing.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReaccionesPageRoutingModule": () => (/* binding */ ReaccionesPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _reacciones_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reacciones.page */ 36609);




const routes = [
    {
        path: '',
        component: _reacciones_page__WEBPACK_IMPORTED_MODULE_0__.ReaccionesPage
    }
];
let ReaccionesPageRoutingModule = class ReaccionesPageRoutingModule {
};
ReaccionesPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ReaccionesPageRoutingModule);



/***/ }),

/***/ 42436:
/*!*******************************************************!*\
  !*** ./src/app/pages/reacciones/reacciones.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReaccionesPageModule": () => (/* binding */ ReaccionesPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _reacciones_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reacciones-routing.module */ 21078);
/* harmony import */ var _reacciones_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reacciones.page */ 36609);
/* harmony import */ var src_app_components_date_date_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/components/date/date.component */ 37986);
/* harmony import */ var src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/components/loading/loading.module */ 39017);
/* harmony import */ var src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/components/search-combo/search-combo.component */ 48386);










let ReaccionesPageModule = class ReaccionesPageModule {
};
ReaccionesPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonicModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_8__.ReactiveFormsModule,
            _reacciones_routing_module__WEBPACK_IMPORTED_MODULE_0__.ReaccionesPageRoutingModule,
            src_app_components_loading_loading_module__WEBPACK_IMPORTED_MODULE_3__.LoadingModule,
        ],
        declarations: [_reacciones_page__WEBPACK_IMPORTED_MODULE_1__.ReaccionesPage, src_app_components_date_date_component__WEBPACK_IMPORTED_MODULE_2__.DateComponent, src_app_components_search_combo_search_combo_component__WEBPACK_IMPORTED_MODULE_4__.SearchComboComponent]
    })
], ReaccionesPageModule);



/***/ }),

/***/ 36609:
/*!*****************************************************!*\
  !*** ./src/app/pages/reacciones/reacciones.page.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReaccionesPage": () => (/* binding */ ReaccionesPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _reacciones_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reacciones.page.html?ngResource */ 8921);
/* harmony import */ var _reacciones_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reacciones.page.scss?ngResource */ 49765);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_reaccionServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/reaccionServices */ 78765);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);














let ReaccionesPage = class ReaccionesPage extends _basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, fb, notificatioService, catalogService, userService, reaccionServices, route) {
        super(ac);
        this.fb = fb;
        this.notificatioService = notificatioService;
        this.catalogService = catalogService;
        this.userService = userService;
        this.reaccionServices = reaccionServices;
        this.route = route;
        this.requiereSincronizar = true;
        this.errorAlCargarCatalogos = false;
        this.medicamentosResumen = [];
        this.infoReaccionesResumen = [];
        this.lotes = [];
        this.editingMedicamento = false;
        this.editingInfoReaccionAdversa = false;
        this.isSubmitted = false;
        this.isSubmittedMedicamento = false;
        this.fechaUsoCorrecta = false;
        this.fechaInicioReaccionCorrecta = true;
        this.fechaFinReaccionCorrecta = true;
        //Mensaje de error en validacion:
        this.errorFechaFinReaccion = 'La fecha fin debe ser menor a la fecha actual y mayor a la fecha de inicio de la reacción';
        this.errorFechaInicioReaccion = 'La fecha de inicio de la reacción debe ser menor a la fecha actual';
        this.currentMedicamento = {};
        this.setCatalogSubscribers();
        this.catalog = catalogService.getCatalogByName('catalogReacciones');
        if (!this.catalog) {
            /*
              Cuando se llama directamente a la pagina sin entrar por login,
              se requiere que se carguen los catálogos
            */
            this.cargarCatalogo();
            this.logLogin();
        }
        reaccionServices.onClearReaccion().subscribe(() => {
            console.log("clear");
            this.loadEditingItem();
        });
        reaccionServices.onEditReaccion().subscribe(() => {
            this.key = this.reaccionServices.reaccion.key;
            console.log("edit");
            console.log(this.frm.value);
            this.loadEditingItem();
        });
        this.initForms();
        if (this.reaccionServices.reaccion) {
            this.key = this.reaccionServices.reaccion.key;
            this.loadEditingItem();
        }
    }
    get medicamentos() {
        return this.frm.controls["medicamentos"];
    }
    get informacionesReaccion() {
        return this.frm.controls["informacionesReaccion"];
    }
    get reacciones() {
        return this.frm.controls["reacciones"];
    }
    get errorControl() {
        return this.frm.controls;
    }
    get seRegistroMedicamento() {
        if (this.medicamentosResumen)
            return this.medicamentosResumen.length > 0;
        return false;
    }
    get seRegistroInfoReaccion() {
        return this.infoReaccionesResumen.length > 0;
    }
    ngOnInit() { }
    logLogin() {
        src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__.UserServices.logMe.appName = 'Fármaco Vigilancia';
        src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__.UserServices.logMe.userName = 'Usuario Público Farmaco Vigilancia';
        src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__.UserServices.logMe.Obs = 'Login';
        this.userService.log();
    }
    setCatalogSubscribers() {
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'catalogReacciones') {
                this.catalog = this.catalogService.getCatalogByName('catalogReacciones');
            }
        });
        this.catalogService.onSyncMessage().subscribe(msg => {
            this.catalogMessage = msg;
        });
        this.catalogService.onErrorToSyncCatalog().subscribe(err => {
            this.errorAlCargarCatalogos = true;
            this.busy = false;
            console.log(err);
            this.show(err);
        });
        this.catalogService.onCatalogLoaded().subscribe(() => {
            this.catalog = this.catalogService.getCatalogByName('catalogReacciones');
            if (this.catalog) {
                if (this.catalog.medicamentosConLotes && this.catalog.medicamentosConLotes.length > 0) { //para que soporte searchComboComponent
                    this.catalog.medicamentosConLotes.forEach(m => m.name = m.articulo);
                }
                console.log(this.catalog);
                this.busy = false;
                this.initFrmReacciones();
            }
        });
    }
    cargarCatalogo() {
        /*
          llama directamente al servicio web de guardado
          no guarda de manera offline
        */
        this.catalogMessage = "Cargando catalogos...";
        this.busy = true;
        this.catalogService.prepareCacheCatalogs('catalogReacciones');
        this.requiereSincronizar = false;
    }
    loadEditingItem() {
        this.clearForm();
        if (this.reaccionServices.reaccion) { // si se esta editando un registro existente
            this.frm.patchValue(this.reaccionServices.reaccion);
            //se carga medicamentos
            if (this.reaccionServices.reaccion.medicamentos) {
                this.reaccionServices.reaccion.medicamentos.forEach(m => {
                    const frmMedicamento = this.getMedicamentoForm();
                    frmMedicamento.patchValue(m);
                    this.medicamentos.push(frmMedicamento);
                });
                this.setMedicamentoResumen();
            }
            //se cargan reacciones
            if (this.reaccionServices.reaccion.reacciones) {
                this.reacciones.patchValue(this.reaccionServices.reaccion.reacciones);
            }
            //se carga información de reacciones
            if (this.reaccionServices.reaccion.informacionesReaccion) {
                this.reaccionServices.reaccion.informacionesReaccion.forEach(i => {
                    const frmInfoReaccion = this.getInfoReaccionForm();
                    frmInfoReaccion.patchValue(i);
                    this.informacionesReaccion.push(frmInfoReaccion);
                });
                this.setInfoReaccionResumen();
            }
        }
        else {
            this.clearForm();
        }
    }
    initForms() {
        this.frm = this.fb.group({
            nombres: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            apellidos: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            sexo: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            idRangoEdad: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            pesoKg: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.compose([
                    _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.min(1),
                    _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.max(200)
                ])],
            alturaCm: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.compose([
                    _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.min(1),
                    _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.max(250)
                ])],
            idQuienPadecioReaccion: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            padeceOtraEnfermedad: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            otraEnfermedad: null,
            medicamentos: this.fb.array([]),
            reacciones: this.fb.array([]),
            informacionesReaccion: this.fb.array([]),
            notificador: [
                (this.userService.currentUser) ? this.userService.currentUser.Nombre : null,
                _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required
            ],
            notificadorMail: [
                (this.userService.currentUser) ? this.userService.currentUser.correo : null,
                _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.email
            ],
            notificadorTelefono: null,
        });
        this.frmCurrentMedicamento = this.getMedicamentoForm();
        this.initFrmReacciones();
        this.frmCurrentInfoReaccion = this.getInfoReaccionForm();
    }
    getInfoReaccionForm() {
        return this.fb.group({
            id: null,
            sintomas: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            fechaInicio: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            fechaFin: null,
            idEstadoPersonaAfectada: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            siguioTratamiento: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            tratamiento: null,
        });
    }
    clearForm() {
        console.log("clearForm");
        this.frm.reset();
        this.medicamentos.clear();
        this.setMedicamentoResumen();
        this.reacciones.patchValue(this.catalog.reacciones);
        this.informacionesReaccion.clear();
        this.setInfoReaccionResumen();
        if (this.userService.currentUser) {
            this.frm.controls["notificador"].patchValue(this.userService.currentUser.Nombre);
            this.frm.controls["notificadorMail"].patchValue(this.userService.currentUser.correo);
        }
    }
    initFrmReacciones() {
        if (this.catalog) {
            this.catalog.reacciones.forEach(r => {
                const frm = this.getReaccionForm();
                frm.patchValue(r);
                this.reacciones.push(frm);
            });
        }
    }
    getMedicamentoForm() {
        return this.fb.group({
            id: null,
            codMedicamento: [null],
            paraQueUtilizo: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            posologia: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            codViaAdministracion: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            lote: [null],
            fechaVencimiento: [null],
            fechaUtilizacion: null,
            idQuePasoConMedicamento: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            cuandoDejoUsar: null,
            haVueltoReaccion: null,
            cantidadFrecuencia: null
        });
    }
    getReaccionForm() {
        return this.fb.group({
            id: null,
            name: null,
            selected: false
        });
    }
    medicamentoValid() {
        if (!this.currentMedicamento.medicamento) {
            this.show('Debe seleccionar el medicamento');
            return false;
        }
        return true;
    }
    guardarMedicamento() {
        if (!this.medicamentoValid())
            return;
        this.isSubmittedMedicamento = true;
        if (this.frmCurrentMedicamento.invalid || !this.fechaUsoCorrecta) {
            this.show('Por Favor registre los campos requeridos de medicamento!!');
            return;
        }
        const medicamentoObj = this.frmCurrentMedicamento.value;
        if (medicamentoObj.id) { //se edita
            this.editMedicamentoObj(medicamentoObj);
        }
        else { //nuevo
            this.newMedicamentoObj(medicamentoObj);
        }
        this.setMedicamentoResumen();
        this.cancelar(); //se limpia el formulario
        console.log(this.frmCurrentMedicamento.value);
    }
    newMedicamentoObj(medicamentoObj) {
        console.log(medicamentoObj);
        medicamentoObj.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__.StringUtils.getUnicKey();
        medicamentoObj.codMedicamento = this.currentMedicamento.medicamento.codArticulo;
        let tmp = this.getMedicamentoForm();
        tmp.patchValue(medicamentoObj);
        this.medicamentos.push(tmp);
    }
    editMedicamentoObj(medicamentoObj) {
        console.log(medicamentoObj);
        let medArr = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__.ObjectUtils.getObjectCopy(this.medicamentos.value);
        const id = medArr.findIndex(med => med.id == medicamentoObj.id);
        medicamentoObj.codMedicamento = this.currentMedicamento.medicamento.codArticulo;
        medArr[id] = medicamentoObj;
        this.frm.controls["medicamentos"].patchValue(medArr);
    }
    deleteMedicamento(idMedicamento) {
        const id = this.medicamentos.value.findIndex(med => med.id == idMedicamento);
        this.medicamentos.removeAt(id);
        this.setMedicamentoResumen();
    }
    setMedicamentoResumen() {
        this.medicamentosResumen = [];
        this.medicamentos.value.forEach(med => {
            this.medicamentosResumen.push({
                id: med.id,
                medicamento: this.currentMedicamento.medicamento.name,
                paraQueUtilizo: med.paraQueUtilizo,
                viaAdmnistracion: this.getViaAdministracionById(med.codViaAdministracion)
            });
            console.log(this.currentMedicamento);
            console.log(this.medicamentosResumen);
        });
        this.isSubmittedMedicamento = false;
    }
    getViaAdministracionById(id) {
        const ms = this.catalog.viaAdministracion.find(m => m.id == id);
        return ms.name;
    }
    editMedicamento(idMedicamento) {
        const medObj = this.medicamentos.value.find(m => m.id == idMedicamento);
        console.log(medObj);
        console.log(this.catalog.medicamentosConLotes);
        var tmp = this.catalog.medicamentosConLotes.find(m => m.codArticulo == medObj.codMedicamento);
        console.log(tmp);
        this.currentMedicamento.medicamento = tmp;
        this.frmCurrentMedicamento.patchValue(medObj);
        this.editingMedicamento = true;
    }
    cancelar() {
        if (this.currentMedicamento)
            this.currentMedicamento.medicamento = {};
        this.editingMedicamento = false;
        this.frmCurrentMedicamento.reset();
        this.lotes = [];
    }
    /**
     * Es el guardado general del objeto
     * @param ac objeto acordion de la vista
     */
    guardar(ac) {
        this.isSubmitted = true;
        if (this.validForm(ac)) {
            this.reaccionServices.reaccion = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__.ObjectUtils.getObjectCopy(this.frm.value);
            this.reaccionServices.reaccion.key =
                (this.key) ? this.key : src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__.StringUtils.getUnicKey(); //si se edita o es nuevo
            this.reaccionServices.reaccion.fechaRegistro = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__.StringUtils.getCurrentDate();
            if (this.requiereSincronizar) {
                this.notificatioService.saveItemOnCache(this.reaccionServices.reaccion, 'reacciones');
                this.clearForm();
            }
            else { //se guarda directamente en el servidor
                console.log(this.reaccionServices.reaccion);
                this.reaccionServices.saveReaccion().subscribe(resp => {
                    console.log(resp);
                    if (resp && resp.length > 0) {
                        const me = resp[0];
                        if (me == "ok") {
                            this.show("Se ha guardado correctamente su reporte");
                            this.clearForm();
                        }
                        else
                            this.show("Error: " + me);
                    }
                });
            }
            this.isSubmitted = false;
            if (this.requiereSincronizar)
                this.route.navigateByUrl('tabs/notification');
        }
    }
    validForm(ac) {
        if (!this.frm.valid) {
            ac.value = 'paciente'; //abre el accordion en paciente
            this.show('Por Favor registre los campos requeridos!!');
            return false;
        }
        if (this.medicamentos.length == 0) {
            ac.value = 'medicamentos';
            this.show('Debe registrar al menos un medicamento!!');
            return false;
        }
        let reaccionesSeleccionadas = this.reacciones.value.find(r => r.selected);
        if (!reaccionesSeleccionadas) {
            ac.value = 'reacciones';
            this.show('Debe registrar al menos una reacción!!');
            return false;
        }
        if (this.informacionesReaccion.length == 0) {
            ac.value = 'informacionReaccion';
            this.show('Debe registrar al menos un registro de información asociada a la reacción!!');
            return false;
        }
        return true;
    }
    onMedicamentoSelected(medicamento) {
        console.log(medicamento);
        if (medicamento && medicamento.lotes) //cuando se encera
            this.lotes = medicamento.lotes;
    }
    onLoteSelected(e) {
        if (!e.detail.value)
            return;
        const loteValue = e.detail.value;
        const lote = this.lotes.find(l => l.lote == loteValue);
        this.frmCurrentMedicamento.controls["fechaVencimiento"].patchValue(lote.fechaVen);
    }
    dateChange(e) {
        var hoy = new Date();
        hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
        console.log('hoy', hoy);
        console.log(e.date);
        this.fechaUsoCorrecta = (e.date < hoy);
    }
    onQuePasoSelected(e, me) {
        console.log(e.detail);
        console.log(me);
    }
    guardarInfoReaccionAdversa() {
        console.log(this.fechaFinReaccionCorrecta);
        if (!this.infoReaccionAdversaValid()) {
            this.frmCurrentInfoReaccion.markAllAsTouched();
            return;
        }
        const obj = this.frmCurrentInfoReaccion.value;
        if (obj.id) { //se edita
            this.editInfoReaccionObj(obj);
        }
        else { //nuevo
            this.newInfoReaccionObj(obj);
        }
        this.setInfoReaccionResumen();
        this.cancelarInfoReaccionAdversa(); //se limpia el formulario
    }
    infoReaccionAdversaValid() {
        if (!this.fechaFinReaccionCorrecta) {
            this.show(this.errorFechaFinReaccion);
            return false;
        }
        if (!this.fechaInicioReaccionCorrecta) {
            this.show(this.errorFechaInicioReaccion);
            return false;
        }
        if (this.frmCurrentInfoReaccion.invalid) {
            this.show('Por Favor registre los campos requeridos de la información de la reacción!!');
            return false;
        }
        if (this.frmCurrentInfoReaccion.value.siguioTratamiento == 'true') {
            if (!this.frmCurrentInfoReaccion.value.tratamiento) {
                this.show('Si siguió un tratamiento por favor indique cual');
                return false;
            }
        }
        return true;
    }
    setInfoReaccionResumen() {
        this.infoReaccionesResumen = [];
        this.informacionesReaccion.value.forEach(obj => {
            this.infoReaccionesResumen.push({
                id: obj.id,
                sintomas: obj.sintomas,
                fechaInicio: obj.fechaInicio,
                estadoActual: this.getEstadoActualById(obj.idEstadoPersonaAfectada)
            });
        });
    }
    getEstadoActualById(id) {
        this.catalog.estadoPersonaAfectada;
        const ms = this.catalog.estadoPersonaAfectada.find(m => m.id == id);
        return ms.name;
    }
    cancelarInfoReaccionAdversa() {
        this.editingInfoReaccionAdversa = false;
        this.frmCurrentInfoReaccion.reset();
        this.fechaFinReaccionCorrecta = true; //para que no aparezca el mensaje de error y permita agregar
    }
    newInfoReaccionObj(obj) {
        obj.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_6__.StringUtils.getUnicKey();
        let tmp = this.getInfoReaccionForm();
        tmp.patchValue(obj);
        this.informacionesReaccion.push(tmp);
    }
    editInfoReaccionObj(obj) {
        let arr = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_5__.ObjectUtils.getObjectCopy(this.informacionesReaccion.value);
        const id = arr.findIndex(o => o.id == obj.id);
        arr[id] = obj;
        console.log(arr);
        console.log(obj);
        this.frm.controls["informacionesReaccion"].patchValue(arr);
    }
    deleteInfoReaccionObj(idInfoReaccion) {
        const id = this.informacionesReaccion.value.findIndex(o => o.id == idInfoReaccion);
        this.informacionesReaccion.removeAt(id);
        this.setInfoReaccionResumen();
        this.cancelarInfoReaccionAdversa();
        console.log(this.frm.value);
    }
    editInfoReaccion(id) {
        const obj = this.informacionesReaccion.value.find(o => o.id == id);
        console.log(obj);
        this.frmCurrentInfoReaccion.patchValue(obj);
        this.fechaFinReaccionCorrecta = true;
        console.log(this.frmCurrentInfoReaccion.value);
        this.editingInfoReaccionAdversa = true;
    }
    fechaInicioReaccionChange(e) {
        var hoy = new Date();
        hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
        this.fechaInicioReaccionCorrecta = (e.date < hoy);
    }
    fechaFinReaccionChange(e) {
        if (!e.dateValue) { //la fecha fin no es requerida
            this.fechaFinReaccionCorrecta = true;
            return;
        }
        var hoy = new Date();
        hoy.setHours(23, 59, 0, 0); //para no traer la hora y que bloque la fecha actual
        const fechaInicio = this.frmCurrentInfoReaccion.value.fechaInicio;
        const fechaFin = e.date;
        this.fechaFinReaccionCorrecta = (fechaFin < hoy) && (fechaInicio <= e.dateValue);
        console.log('fechaCorrecta', this.fechaFinReaccionCorrecta);
        console.log('hoy', hoy);
        console.log('inicio', fechaInicio);
        console.log('fin', fechaFin);
        console.log(e);
    }
};
ReaccionesPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.AlertController },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormBuilder },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_3__.NotificationServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_7__.CatalogServices },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_8__.UserServices },
    { type: src_app_services_reaccionServices__WEBPACK_IMPORTED_MODULE_4__.ReaccionServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router }
];
ReaccionesPage = (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_13__.Component)({
        selector: 'app-reacciones',
        template: _reacciones_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_reacciones_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ReaccionesPage);



/***/ }),

/***/ 49765:
/*!******************************************************************!*\
  !*** ./src/app/pages/reacciones/reacciones.page.scss?ngResource ***!
  \******************************************************************/
/***/ ((module) => {

module.exports = ".error {\n  color: red;\n  font-size: 12px;\n}\n\n/*ion-accordion.accordion-expanding ion-item[slot=\"header\"],\nion-accordion.accordion-expanded ion-item[slot=\"header\"]{\n    --color: red;\n}*/\n\n/*\nion-accordion.accordion-collapsed ion-item[slot=\"header\"],\nion-accordion.accordion-collaping ion-item[slot=\"header\"],\nion-accordion.accordion-expanded ion-item[slot=\"header\"],\nion-accordion.accordion-expanding ion-item[slot=\"header\"]{\n    font-size: 20px;\n    font-weight: bold;\n}*/\n\nion-item[slot=header] {\n  font-size: 20px;\n  font-weight: bold;\n}\n\nth {\n  padding-left: 10px;\n  padding-right: 10px;\n  font-size: 14px;\n}\n\ntd {\n  padding-left: 5px;\n  padding-right: 5px;\n  font-size: 12px;\n  font-weight: lighter;\n}\n\nspan {\n  color: #3880ff;\n}\n\n/*\n.alert-radio-label.sc-ion-alert-md{\n    white-space: normal !important;\n}\n.alert-radio-label.sc-ion-alert-ios{\n    white-space: normal !important;\n}*/\n\n.ion-option {\n  text-overflow: inherit;\n  white-space: normal;\n  padding-top: 20px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlYWNjaW9uZXMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksVUFBQTtFQUNBLGVBQUE7QUFDSjs7QUFDQTs7O0VBQUE7O0FBSUE7Ozs7Ozs7RUFBQTs7QUFTQTtFQUNJLGVBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNBO0VBQ0ksa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0VBQ0Esb0JBQUE7QUFHSjs7QUFEQTtFQUNJLGNBQUE7QUFJSjs7QUFGQTs7Ozs7O0VBQUE7O0FBT0E7RUFDSSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsaUJBQUE7QUFLSiIsImZpbGUiOiJyZWFjY2lvbmVzLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5lcnJvcntcclxuICAgIGNvbG9yOiByZWQ7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbn1cclxuLyppb24tYWNjb3JkaW9uLmFjY29yZGlvbi1leHBhbmRpbmcgaW9uLWl0ZW1bc2xvdD1cImhlYWRlclwiXSxcclxuaW9uLWFjY29yZGlvbi5hY2NvcmRpb24tZXhwYW5kZWQgaW9uLWl0ZW1bc2xvdD1cImhlYWRlclwiXXtcclxuICAgIC0tY29sb3I6IHJlZDtcclxufSovXHJcbi8qXHJcbmlvbi1hY2NvcmRpb24uYWNjb3JkaW9uLWNvbGxhcHNlZCBpb24taXRlbVtzbG90PVwiaGVhZGVyXCJdLFxyXG5pb24tYWNjb3JkaW9uLmFjY29yZGlvbi1jb2xsYXBpbmcgaW9uLWl0ZW1bc2xvdD1cImhlYWRlclwiXSxcclxuaW9uLWFjY29yZGlvbi5hY2NvcmRpb24tZXhwYW5kZWQgaW9uLWl0ZW1bc2xvdD1cImhlYWRlclwiXSxcclxuaW9uLWFjY29yZGlvbi5hY2NvcmRpb24tZXhwYW5kaW5nIGlvbi1pdGVtW3Nsb3Q9XCJoZWFkZXJcIl17XHJcbiAgICBmb250LXNpemU6IDIwcHg7XHJcbiAgICBmb250LXdlaWdodDogYm9sZDtcclxufSovXHJcblxyXG5pb24taXRlbVtzbG90PVwiaGVhZGVyXCJde1xyXG4gICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxudGh7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDEwcHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMHB4O1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG59XHJcbnRke1xyXG4gICAgcGFkZGluZy1sZWZ0OiA1cHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiA1cHg7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICBmb250LXdlaWdodDogbGlnaHRlcjtcclxufVxyXG5zcGFue1xyXG4gICAgY29sb3I6ICMzODgwZmY7XHJcbn1cclxuLypcclxuLmFsZXJ0LXJhZGlvLWxhYmVsLnNjLWlvbi1hbGVydC1tZHtcclxuICAgIHdoaXRlLXNwYWNlOiBub3JtYWwgIWltcG9ydGFudDtcclxufVxyXG4uYWxlcnQtcmFkaW8tbGFiZWwuc2MtaW9uLWFsZXJ0LWlvc3tcclxuICAgIHdoaXRlLXNwYWNlOiBub3JtYWwgIWltcG9ydGFudDtcclxufSovXHJcbi5pb24tb3B0aW9uIHtcclxuICAgIHRleHQtb3ZlcmZsb3c6IGluaGVyaXQ7XHJcbiAgICB3aGl0ZS1zcGFjZTogbm9ybWFsO1xyXG4gICAgcGFkZGluZy10b3A6IDIwcHg7XHJcbiB9XHJcblxyXG4iXX0= */";

/***/ }),

/***/ 8921:
/*!******************************************************************!*\
  !*** ./src/app/pages/reacciones/reacciones.page.html?ngResource ***!
  \******************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-item >\r\n    <div>\r\n      <span>(+) Se puede registrar uno o varios registros</span><br>\r\n      <span>(*) Campos obligatorios</span>\r\n    </div>\r\n  </ion-item>\r\n  \r\n  <app-loading [show]=\"busy\" [text]=\"catalogMessage\"></app-loading>\r\n  <form *ngIf=\"!busy && !errorAlCargarCatalogos\" [formGroup]=\"frm\">\r\n    <ion-accordion-group #acgReacciones>\r\n      <ion-accordion value=\"paciente\">\r\n        <ion-item slot=\"header\">\r\n          <ion-label>Paciente</ion-label>\r\n        </ion-item>\r\n        <ion-list slot=\"content\">\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Nombres (*)</ion-label>\r\n            <ion-input formControlName=\"nombres\" required></ion-input>\r\n            <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.nombres.errors?.required\">\r\n              *Los Nombres son requeridos\r\n            </span>\r\n          </ion-item>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Apellidos (*)</ion-label>\r\n            <ion-input formControlName=\"apellidos\"></ion-input>\r\n            <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.apellidos.errors?.required\">\r\n              *Los Apellidos son requeridos\r\n            </span>\r\n          </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Sexo (*)</ion-label>\r\n              <ion-select formControlName=\"sexo\">\r\n                <ion-select-option value=\"m\">Masculino</ion-select-option>\r\n                <ion-select-option value=\"f\">Femenino</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.sexo.errors?.required\">\r\n                *El Campo sexo es requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Rango Edad (*)</ion-label>\r\n              <ion-select formControlName=\"idRangoEdad\" >\r\n                <ion-select-option *ngFor=\"let rango of this.catalog.rangoEdad\" value=\"{{rango.id}}\">{{rango.name}}</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.idRangoEdad.errors?.required\">\r\n                *El Rango de Edad es requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Peso (Kg)</ion-label>\r\n              <ion-input type=\"number\" formControlName=\"pesoKg\"></ion-input>\r\n              <span class=\"error\" *ngIf=\"isSubmitted && (frm.controls.pesoKg.errors?.max || frm.controls.pesoKg.errors?.min)\">\r\n                *El rango de peso permitido es de 1 a 200 kg.\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Altura (cm)</ion-label>\r\n              <ion-input type=\"number\" formControlName=\"alturaCm\"></ion-input>\r\n              <span class=\"error\" *ngIf=\"isSubmitted && (frm.controls.alturaCm.errors?.max || frm.controls.alturaCm.errors?.min)\">\r\n                *El rango de altura permitido es de 1 a 250 cm.\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Quién ha padecido la reacción adversa? (*)</ion-label>\r\n              <ion-select formControlName=\"idQuienPadecioReaccion\" >\r\n                <ion-select-option *ngFor=\"let valor of this.catalog.quienPadecioReaccion\" value=\"{{valor.id}}\">{{valor.name}}</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.idQuienPadecioReaccion.errors?.required\">\r\n                *Este campo es requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Padece otra enfermedad?</ion-label>\r\n              <ion-select formControlName=\"padeceOtraEnfermedad\" (ionChange)=\"itemId = $event.detail.value\" >\r\n                <ion-select-option value=\"true\">Si</ion-select-option>\r\n                <ion-select-option value=\"false\">No</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.padeceOtraEnfermedad.errors?.required\">\r\n                *Este campo es requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"itemId=='true'\">\r\n              <ion-label position=\"floating\">Otra Enfermedad</ion-label>\r\n              <ion-input formControlName=\"otraEnfermedad\"></ion-input>\r\n            </ion-item>\r\n        </ion-list>\r\n      </ion-accordion>\r\n      <ion-accordion value=\"medicamentos\">\r\n        <ion-item slot=\"header\">\r\n          <ion-label>Medicamentos <span>(+)</span></ion-label>\r\n        </ion-item>\r\n        <ion-list slot=\"content\">\r\n          <div style=\"padding-left: 10px; padding-right: 10px;\">\r\n            <table  align=\"center\" border=\"1\" *ngIf=\"this.seRegistroMedicamento\">\r\n              <thead>\r\n                <th>Medicamento</th>\r\n                <th>Para que utilizo</th>\r\n                <th>Via Administracion</th>\r\n              </thead>\r\n              <tbody>\r\n                <tr *ngFor=\"let med of this.medicamentosResumen\">\r\n                  <td>{{med.medicamento}}</td>\r\n                  <td>{{med.paraQueUtilizo}}</td>\r\n                  <td>{{med.viaAdmnistracion}}</td>\r\n                  <td>\r\n                    <ion-icon name=\"create\" style=\"color: green; font-size: 16px; zoom:2.0;\" (click)=\"editMedicamento(med.id)\"></ion-icon>\r\n                  </td>\r\n                  <td *ngIf=\"!this.editingMedicamento\">\r\n                    <ion-icon name=\"trash\" style=\"color: red; zoom:2.0;\" (click)=\"deleteMedicamento(med.id)\"></ion-icon>\r\n                  </td>\r\n                </tr>\r\n              </tbody>\r\n            </table>\r\n          </div>\r\n          <form [formGroup]=\"frmCurrentMedicamento\">\r\n            <app-search-combo [data]=\"this.catalog.medicamentosConLotes\" (selectedItemChange)=\"onMedicamentoSelected($event)\"\r\n              [(selectedItem)]=\"currentMedicamento.medicamento\" label=\"Medicamento\"></app-search-combo>\r\n            <ion-item *ngIf=\"this.lotes.length>0\">\r\n              <ion-label position=\"floating\">Lote (*)</ion-label>\r\n              <ion-select (ionChange)=\"onLoteSelected($event)\" formControlName=\"lote\" >\r\n                <ion-select-option *ngFor=\"let l of lotes\" value=\"{{l.lote}}\">{{l.lote}}</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmittedMedicamento && frmCurrentMedicamento.controls.lote.errors?.required\">\r\n                *Lote requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"this.lotes.length>0\">\r\n              <ion-label position=\"floating\">Fecha Vencimiento</ion-label>\r\n              <ion-input formControlName=\"fechaVencimiento\"></ion-input>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Para que utilizó el medicamento? (*)</ion-label>\r\n              <ion-input formControlName=\"paraQueUtilizo\" required></ion-input>\r\n              <span class=\"error\" *ngIf=\"isSubmittedMedicamento && frmCurrentMedicamento.controls.paraQueUtilizo.errors?.required\">\r\n                *Requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">¿Cómo utilizó el medicamento? (Posología) (*)</ion-label>\r\n              <ion-input formControlName=\"posologia\" required></ion-input>\r\n              <span class=\"error\" *ngIf=\"isSubmittedMedicamento && frmCurrentMedicamento.controls.posologia.errors?.required\">\r\n                *Requerido\r\n              </span>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Via de administración (*)</ion-label>\r\n              <ion-select formControlName=\"codViaAdministracion\" >\r\n                <ion-select-option *ngFor=\"let valor of this.catalog.viaAdministracion\" value=\"{{valor.id}}\">{{valor.name}}</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmittedMedicamento && frmCurrentMedicamento.controls.codViaAdministracion.errors?.required\">\r\n                *Via de administración requerida\r\n              </span>\r\n            </ion-item>\r\n            <app-date label=\"Cuando Uso el medicamento? (*)\" formControlName=\"fechaUtilizacion\" (onChange)=\"dateChange($event)\"></app-date>\r\n            <span class=\"error\" style=\"padding-left: 15px;\" *ngIf=\"(isSubmittedMedicamento &&  !fechaUsoCorrecta) || (!fechaUsoCorrecta && frmCurrentMedicamento.value.fechaUtilizacion)\">\r\n              *La fecha de uso debe ser menor a la fecha actual\r\n            </span>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Qué ha pasado con el medicamento? (*)</ion-label>\r\n              <ion-select \r\n                #selQuePasoConMedicamento\r\n                formControlName=\"idQuePasoConMedicamento\" (ionChange)=\"itemId = $event.detail.value\" >\r\n                <ion-select-option *ngFor=\"let valor of this.catalog.quePasoConMedicamento\" value=\"{{valor.id}}\">{{valor.name}}</ion-select-option>\r\n              </ion-select>\r\n              <span class=\"error\" *ngIf=\"isSubmittedMedicamento && frmCurrentMedicamento.controls.idQuePasoConMedicamento.errors?.required\">\r\n                *Este campo es requerido\r\n              </span>\r\n            </ion-item>\r\n            <app-date *ngIf=\"itemId==72\" label=\"¿Cuándo dejó de utilizarlo?\" formControlName=\"cuandoDejoUsar\"></app-date>\r\n            <ion-item *ngIf=\"itemId==73\">\r\n              <ion-label position=\"floating\">¿Ha vuelto a tener una reacción?</ion-label>\r\n              <ion-select formControlName=\"haVueltoReaccion\" >\r\n                <ion-select-option value=\"true\">Si</ion-select-option>\r\n                <ion-select-option value=\"false\">No</ion-select-option>\r\n              </ion-select>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"itemId==75\">\r\n              <ion-label position=\"floating\">Indique cantidad/frecuencia</ion-label>\r\n              <ion-input formControlName=\"cantidadFrecuencia\"></ion-input>\r\n            </ion-item>\r\n          </form>\r\n          <ion-list style=\"text-align: center;\">\r\n            <ion-button fill=\"clear\" *ngIf=\"!this.editingMedicamento\" (click)=\"guardarMedicamento();\" >Agregar</ion-button>\r\n            <ion-button fill=\"clear\" *ngIf=\"this.editingMedicamento\" (click)=\"guardarMedicamento();\" >Aceptar</ion-button>\r\n            <ion-button fill=\"clear\" *ngIf=\"this.editingMedicamento\" (click)=\"cancelar();\" >Cancelar</ion-button>\r\n          </ion-list>\r\n        </ion-list>\r\n      </ion-accordion> \r\n      <ion-accordion value=\"reacciones\">\r\n        <ion-item slot=\"header\">\r\n          <ion-label>Reacciones</ion-label>\r\n        </ion-item>\r\n        <ion-list slot=\"content\" formArrayName=\"reacciones\">\r\n          <ion-item [formGroupName]=\"i\" *ngFor=\"let item of reacciones.controls; let i=index\">\r\n            <ion-label class=\"ion-text-wrap\">{{item.value.name}}</ion-label>\r\n            <ion-checkbox color=\"primary\" formControlName=\"selected\" slot=\"start\"></ion-checkbox>\r\n          </ion-item>\r\n        </ion-list>\r\n      </ion-accordion>\r\n      <ion-accordion value=\"informacionReaccion\">\r\n        <ion-item slot=\"header\">\r\n          <ion-label class=\"ion-text-wrap\">Información sobre reacción adversa <span>(+)</span></ion-label>\r\n        </ion-item>\r\n        <ion-list slot=\"content\">\r\n          <div style=\"padding-left: 10px; padding-right: 10px;\">\r\n            <table  align=\"center\" border=\"1\" *ngIf=\"this.seRegistroInfoReaccion\">\r\n              <thead>\r\n                <th>Reaccion</th>\r\n                <th>Inicio</th>\r\n                <th>Estado Actual</th>\r\n              </thead>\r\n              <tbody>\r\n                <tr *ngFor=\"let obj of this.infoReaccionesResumen\">\r\n                  <td>{{obj.sintomas}}</td>\r\n                  <td>{{obj.fechaInicio}}</td>\r\n                  <td>{{obj.estadoActual}}</td>\r\n                  \r\n                  <td>\r\n                    <ion-icon name=\"create\" style=\"color: green; font-size: 16px; zoom:2.0;\" (click)=\"editInfoReaccion(obj.id)\"></ion-icon>\r\n                  </td>\r\n                  <td *ngIf=\"!this.editingInfoReaccionAdversa\">\r\n                    <ion-icon name=\"trash\" style=\"color: red; zoom:2.0;\" (click)=\"deleteInfoReaccionObj(obj.id)\"></ion-icon>\r\n                  </td>\r\n                </tr>\r\n              </tbody>\r\n            </table>\r\n          </div>\r\n          <form [formGroup]=\"frmCurrentInfoReaccion\">\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Síntomas de la reacción adversa (*)</ion-label>\r\n              <ion-input formControlName=\"sintomas\"></ion-input>\r\n            </ion-item>\r\n            <app-date label=\"Inicio síntomas (*)\" formControlName=\"fechaInicio\" (onChange)=\"fechaInicioReaccionChange($event)\"></app-date>\r\n            <span class=\"error\" style=\"padding-left: 15px;\" *ngIf=\"!fechaInicioReaccionCorrecta\">\r\n              *{{errorFechaInicioReaccion}}\r\n            </span>\r\n            <app-date label=\"Fin síntomas (Si aplica)\" formControlName=\"fechaFin\" (onChange)=\"fechaFinReaccionChange($event)\"></app-date>\r\n            <span class=\"error\" style=\"padding-left: 15px;\" *ngIf=\"!fechaFinReaccionCorrecta\">\r\n              *{{errorFechaFinReaccion}}\r\n            </span>\r\n            <ion-item>\r\n              <ion-label position=\"floating\">Cuál es el estado actual de la persona afectada? (*)</ion-label>\r\n              <ion-select formControlName=\"idEstadoPersonaAfectada\" >\r\n                <ion-select-option *ngFor=\"let item of this.catalog.estadoPersonaAfectada\" value=\"{{item.id}}\">{{item.name}}</ion-select-option>\r\n              </ion-select>\r\n            </ion-item>\r\n            <ion-item>\r\n              <ion-label position=\"floating\" class=\"ion-text-wrap\">Ha seguido algún tratamiento para que mejoren los síntomas? (*)</ion-label>\r\n              <ion-select \r\n                formControlName=\"siguioTratamiento\"\r\n                (ionChange)=\"siguioTrat = $event.detail.value\"\r\n                >\r\n                <ion-select-option value=\"true\">Si</ion-select-option>\r\n                <ion-select-option value=\"false\">No</ion-select-option>\r\n              </ion-select>\r\n            </ion-item>\r\n            <ion-item *ngIf=\"siguioTrat=='true'\">\r\n              <ion-label position=\"floating\">Tratamiento</ion-label>\r\n              <ion-input formControlName=\"tratamiento\"></ion-input>\r\n            </ion-item>\r\n          </form>\r\n        <ion-list style=\"text-align: center;\">\r\n          <ion-button fill=\"clear\" *ngIf=\"!this.editingInfoReaccionAdversa\" (click)=\"guardarInfoReaccionAdversa();\" >Agregar</ion-button>\r\n          <ion-button fill=\"clear\" *ngIf=\"this.editingInfoReaccionAdversa\" (click)=\"guardarInfoReaccionAdversa();\" >Aceptar</ion-button>\r\n          <ion-button fill=\"clear\" *ngIf=\"this.editingInfoReaccionAdversa\" (click)=\"cancelarInfoReaccionAdversa();\" >Cancelar</ion-button>\r\n        </ion-list>\r\n          \r\n        </ion-list>\r\n      </ion-accordion>\r\n      <ion-accordion value=\"notificador\">\r\n        <ion-item slot=\"header\">\r\n          <ion-label>Datos del Notificador</ion-label>\r\n        </ion-item>\r\n        <ion-list slot=\"content\">\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Nombres</ion-label>\r\n            <ion-input formControlName=\"notificador\" required></ion-input>\r\n            <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.notificador.errors?.required\">\r\n              *Los Nombres son requeridos\r\n            </span>\r\n          </ion-item>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Correo</ion-label>\r\n            <ion-input formControlName=\"notificadorMail\"></ion-input>\r\n            <span class=\"error\" *ngIf=\"isSubmitted && frm.controls.notificadorMail.errors?.email\">\r\n              *El correo no tiene un formato correcto\r\n            </span>\r\n          </ion-item>\r\n          <ion-item>\r\n            <ion-label position=\"floating\">Teléfono</ion-label>\r\n            <ion-input formControlName=\"notificadorTelefono\"></ion-input>\r\n          </ion-item>\r\n        </ion-list>\r\n      </ion-accordion>\r\n    </ion-accordion-group>\r\n    <ion-button expand=\"block\" (click)=\"guardar(acgReacciones);\">Guardar</ion-button>\r\n  </form>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_reacciones_reacciones_module_ts.js.map