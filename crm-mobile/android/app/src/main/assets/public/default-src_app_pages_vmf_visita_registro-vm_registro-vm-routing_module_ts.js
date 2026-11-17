"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_pages_vmf_visita_registro-vm_registro-vm-routing_module_ts"],{

/***/ 31709:
/*!****************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/registro-vm/registro-vm-routing.module.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroVMPageRoutingModule": () => (/* binding */ RegistroVMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _registro_vm_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-vm.page */ 94024);




const routes = [
    {
        path: '',
        component: _registro_vm_page__WEBPACK_IMPORTED_MODULE_0__.RegistroVMPage
    }
];
let RegistroVMPageRoutingModule = class RegistroVMPageRoutingModule {
};
RegistroVMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], RegistroVMPageRoutingModule);



/***/ }),

/***/ 94024:
/*!******************************************************************!*\
  !*** ./src/app/pages/vmf/visita/registro-vm/registro-vm.page.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RegistroVMPage": () => (/* binding */ RegistroVMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _registro_vm_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-vm.page.html?ngResource */ 92744);
/* harmony import */ var _registro_vm_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./registro-vm.page.scss?ngResource */ 70122);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/pages/basePage */ 94552);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/headerServices */ 55493);
/* harmony import */ var src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/notificationServices */ 58600);
/* harmony import */ var src_app_services_photo_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/photo.service */ 61957);
/* harmony import */ var src_app_services_representanteServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/representanteServices */ 92857);
/* harmony import */ var src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/visitaServices */ 92444);
/* harmony import */ var src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/utils/objectUtils */ 7564);
/* harmony import */ var src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/utils/stringUtils */ 93277);















let RegistroVMPage = class RegistroVMPage extends src_app_pages_basePage__WEBPACK_IMPORTED_MODULE_2__.BasePage {
    constructor(ac, route, photoService, actionSheetController, representanteService, catalogService, notificationService, visitaService, headerService) {
        super(ac);
        this.route = route;
        this.photoService = photoService;
        this.actionSheetController = actionSheetController;
        this.representanteService = representanteService;
        this.catalogService = catalogService;
        this.notificationService = notificationService;
        this.visitaService = visitaService;
        this.headerService = headerService;
        this.currentArticulo = {};
        this.currentEspecialidad = {};
        this.currentControlExhibicion = {};
        this.articulos = [];
        this.especialidades = [];
        this.articulosCE = []; //control de exhibición
        this.tipoCE = ['Producto en Percha', 'Alquileres', 'Competencia'];
        this.estadoArticuloCE = ['Bueno', 'Malo'];
        this.tipoArticulo = [];
        this.catalogService.onCacheCatalogUpdated().subscribe(catalogName => {
            if (catalogName == 'inventario') {
                console.log("actualizo inventario registro VM");
                this.setInventario();
            }
        });
        this.photoService.onPhotoTaked().subscribe(photoData => {
            this.currentControlExhibicion.foto = photoData;
        });
        this.representanteService.onCurrentVisitaSet().subscribe(me => {
            console.log("cuando la página anterior es visitas");
            this.setCurrentVisita(me);
        });
        this.headerService.onPageChanged().subscribe(pageUrl => {
            if (pageUrl == '/tabs/registrarVisitaDetalle') {
                if (src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_8__.VisitaServices.cacheVisita && src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_8__.VisitaServices.cacheVisita.lineas) {
                    let me = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__.ObjectUtils.getObjectCopy(src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_8__.VisitaServices.cacheVisita);
                    src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_8__.VisitaServices.cacheVisita = {};
                    this.setCurrentVisita(me);
                }
            }
        });
        this.notificationService.onItemEdit().subscribe(me => {
            this.currentVisita = me;
        });
    }
    onEspecialidadClear(e) {
        console.log('clear');
        this.articulos = [];
    }
    onEspecialidadChange(e) {
        this.extraerArticulosDeInventario();
        var articulosPorEspecialidad = [];
        console.log(this.currentEspecialidad);
        if (this.tipoArticuloSeleccionado == 'Muestra Médica') {
            if (!this.currentEspecialidad)
                return;
            this.articulos.forEach(a => {
                if (a.especialidades) {
                    a.especialidades.forEach(idEspecialidad => {
                        if (idEspecialidad == this.currentEspecialidad.id)
                            articulosPorEspecialidad.push(a);
                    });
                }
            });
            console.log(articulosPorEspecialidad);
            if (articulosPorEspecialidad && articulosPorEspecialidad.length > 0) {
                this.articulos = articulosPorEspecialidad;
            }
            else
                this.articulos = [];
        }
    }
    setCurrentVisita(me) {
        console.log(me);
        this.currentArticulo = {};
        this.currentVisita = me;
        console.log(this.currentVisita);
        switch (me.tipoUnidad) {
            case 'medico':
                this.tituloUnidad = "Médico";
                break;
            case 'farmacia':
                this.tituloUnidad = "Farmacia";
                break;
        }
        this.setDetalleUnidad();
    }
    setInventario() {
        this.especialidades = this.catalogService.getCatalogByName('especialidades');
        this.inventario = this.catalogService.getCatalogByName('inventario');
        this.inventario = this.inventario.filter(item => item.tipoArticulo != 'Producto Terminado');
        this.extraerArticulosDeInventario();
    }
    ngOnInit() {
        this.setInventario();
        this.inventario.forEach(item => {
            if (!this.tipoArticulo.includes(item.tipoArticulo))
                this.tipoArticulo.push(item.tipoArticulo);
        });
    }
    setDetalleUnidad() {
        if (this.currentVisita.tipoUnidad == 'medico') {
            const medicos = this.catalogService.getCatalogByName('medicos');
            this.detalleUnidad = medicos.find(m => m.id == this.currentVisita.idUnidad);
            if (this.detalleUnidad) {
                this.currentEspecialidad = { id: this.detalleUnidad.especialidad_id, name: this.detalleUnidad.especialidad };
            }
        }
        if (this.currentVisita.tipoUnidad == 'farmacia') {
            const farmacias = this.catalogService.getCatalogByName('farmacias');
            this.currentEspecialidad = this.especialidades.find(e => e.name.toLowerCase() == 'farmacia');
            this.detalleUnidad = farmacias.find(m => m.id == this.currentVisita.idUnidad);
        }
    }
    onTipoProductoChange(e) {
        this.extraerArticulosDeInventario();
    }
    extraerArticulosDeInventario() {
        this.articulos = [];
        if (this.inventario && this.inventario.length > 0) {
            let dataSource = [];
            if (this.tipoArticuloSeleccionado)
                dataSource = this.inventario.filter(item => item.tipoArticulo == this.tipoArticuloSeleccionado);
            else
                dataSource = this.inventario;
            dataSource.forEach(item => {
                this.articulos.push({
                    id: item.idArticulo,
                    name: item.articulo + ' (' + item.cantidad + ' Und)',
                    especialidades: item.especialidades,
                    stock: item.cantidad,
                });
            });
        }
        ;
    }
    agregarArticuloVisita() {
        if (!this.tipoArticuloSeleccionado) {
            this.show("Debe seleccionar el tipo de artículo!!");
            return;
        }
        this.headerService.setViewBackButtonChange(false);
        this.editando = true;
    }
    agregarArticuloCE() {
        if (!this.currentControlExhibicion.tipoCE) {
            this.show("Debe selecciona el tipo exhibición!!");
            return;
        }
        this.headerService.setViewBackButtonChange(false);
        this.editandoCE = true;
    }
    guardarArticulo() {
        if (!this.articuloValido())
            return;
        let linea = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__.ObjectUtils.getObjectCopy(this.currentArticulo);
        if (!linea.id) { //inserción
            linea.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__.StringUtils.getUnicKey();
            this.currentVisita.lineas.push(linea);
        }
        else { //actualizacion
            var index = this.currentVisita.lineas.findIndex(l => l.id == linea.id);
            this.currentVisita.lineas[index] = linea;
        }
        this.cancelar();
    }
    guardarArticuloCE() {
        if (!this.currentVisita.lineasCE)
            this.currentVisita.lineasCE = [];
        if (!this.articuloCEValido())
            return;
        let linea = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__.ObjectUtils.getObjectCopy(this.currentControlExhibicion);
        if (!linea.id) { //inserción
            linea.id = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__.StringUtils.getUnicKey();
            this.currentVisita.lineasCE.push(linea);
        }
        else { //actualizacion
            var index = this.currentVisita.lineasCE.findIndex(l => l.id == linea.id);
            this.currentVisita.lineasCE[index] = linea;
        }
        console.log(this.currentVisita);
        this.cancelarCE();
    }
    onArticuloChange(e) {
        if (this.currentArticulo && this.currentArticulo.articulo && this.currentArticulo.articulo.name) {
            this.editando = true;
        }
    }
    onArticuloCEChange(e) {
        if (this.currentControlExhibicion && this.currentControlExhibicion.articulo && this.currentControlExhibicion.articulo.name) {
            this.editandoCE = true;
        }
    }
    cancelar() {
        this.currentArticulo = {};
        this.currentArticulo.articulo = {};
        this.currentArticulo.articulo.name = null;
        this.editando = false;
        this.headerService.setViewBackButtonChange(true);
    }
    cancelarCE() {
        this.currentControlExhibicion = {};
        this.editandoCE = false;
        this.headerService.setViewBackButtonChange(true);
    }
    articuloValido() {
        if (!(this.currentArticulo.articulo && this.currentArticulo.articulo.name)) {
            this.show('Debe seleccionar el artículo a agregarse!!');
            return false;
        }
        if (this.existeArticulo(this.currentVisita.lineas, this.currentArticulo.articulo, this.currentArticulo.id))
            return false;
        if (!this.currentArticulo.cantidad || this.currentArticulo.cantidad <= 0) {
            this.show('Debe ingresar una cantidad válida');
            return false;
        }
        const stock = this.currentArticulo.articulo.stock;
        if (this.currentArticulo.cantidad > stock) {
            this.show('La cantidad registrada es superior al stock existente de ' + stock + ' Und.!!');
            return false;
        }
        return true;
    }
    articuloCEValido() {
        console.log(this.currentControlExhibicion);
        if (!(this.currentControlExhibicion.articulo && this.currentControlExhibicion.articulo.name)) {
            this.show('Debe seleccionar el artículo a agregarse!!');
            return false;
        }
        if (this.existeArticulo(this.currentVisita.lineasCE, this.currentControlExhibicion.articulo, this.currentControlExhibicion.id))
            return false;
        if (!this.currentControlExhibicion.cantidad) {
            this.show('Debe registrar la cantidad!!');
            return false;
        }
        if (this.currentControlExhibicion.tipoCE != 'Alquileres' && !this.currentControlExhibicion.precio) {
            this.show('Debe registrar el precio!!');
            return false;
        }
        /*if(this.currentControlExhibicion.tipoCE!='Competencia' && !this.currentControlExhibicion.estadoArticuloCE){
          this.show('Debe seleccionar el estado del artículo!!');
          return false;
        } */
        if (!this.currentControlExhibicion.comentario) {
            this.show('Debe registrar un comentario !!');
            return false;
        }
        return true;
    }
    existeArticulo(lineas, articulo, idLinea) {
        console.log(lineas);
        if (idLinea)
            return false;
        for (let l of lineas) {
            if (articulo.id === l.articulo.id) {
                this.show('Ya está registrado este artículo en el listado anterior!!');
                return true;
            }
        }
        return false;
    }
    edit(linea) {
        this.currentArticulo = linea;
        this.editando = true;
    }
    editCE(linea) {
        this.setArticuloCE2(linea.tipoCE);
        this.currentControlExhibicion = linea;
        this.editandoCE = true;
    }
    setArticuloCE(e) {
        const tipoArticuloCE = e.detail.value;
        this.setArticuloCE2(tipoArticuloCE);
    }
    setArticuloCE2(tipoArticuloCE) {
        this.articulosCE = [];
        let catalogName;
        if (tipoArticuloCE == 'Producto en Percha')
            catalogName = 'articulosVenta';
        if (tipoArticuloCE == 'Alquileres')
            catalogName = 'espaciosContratados';
        if (tipoArticuloCE == 'Competencia')
            catalogName = 'articulosCompetencia';
        if (catalogName) {
            this.articulosCE = this.catalogService.getCatalogByName(catalogName);
        }
    }
    deseaBorrar(linea, ce) {
        this.opcionesBorrar(linea, ce);
    }
    opcionesBorrar(linea, ce) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__awaiter)(this, void 0, void 0, function* () {
            if (!linea)
                return;
            const actionSheet = yield this.actionSheetController.create({
                header: 'Esta Seguro de borrar?',
                cssClass: 'my-custom-class',
                buttons: [{
                        text: 'Borrar',
                        role: 'destructive',
                        icon: 'trash',
                        handler: () => {
                            if (!ce)
                                this.borrar(linea);
                            else
                                this.borrarCE(linea);
                        }
                    }, {
                        text: 'Cancel',
                        icon: 'close',
                        role: 'cancel',
                        handler: () => { }
                    }]
            });
            yield actionSheet.present();
        });
    }
    borrar(linea) {
        const index = this.currentVisita.lineas.findIndex(l => l.id == linea.id);
        this.currentVisita.lineas.splice(index, 1);
    }
    borrarCE(linea) {
        const index = this.currentVisita.lineasCE.findIndex(l => l.id == linea.id);
        this.currentVisita.lineasCE.splice(index, 1);
    }
    guardar() {
        console.log(this.currentVisita);
        if (!this.visitaValida())
            return;
        if (!this.currentVisita.key)
            this.currentVisita.key = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__.StringUtils.getUnicKey();
        this.currentVisita.fecha = src_app_utils_stringUtils__WEBPACK_IMPORTED_MODULE_10__.StringUtils.getCurrentDate(false, true);
        console.log(this.currentVisita.fecha);
        let call = this.notificationService.onItemCacheSaved().subscribe(me => {
            call.unsubscribe();
            console.log(me);
            this.quitarVisitaDePendientesPorVisitar();
            this.show("Se ha Guardado la visita exitosamente. Recuerde Sincronizarla para que se registre en planta central!!");
            this.encerarPantalla();
            this.route.navigateByUrl('tabs/home');
        });
        this.notificationService.saveItemOnCache(this.currentVisita, 'visitas');
    }
    visitaValida() {
        const hayLineas = (this.currentVisita.lineas && this.currentVisita.lineas.length > 0) || (this.currentVisita.lineasCE && this.currentVisita.lineasCE.length > 0);
        if (this.currentVisita.tipoUnidad == 'farmacia' && !this.currentVisita.personasVisita) {
            this.show('Debe retistrar la(s) persona(s) que visitó!!');
            return false;
        }
        if (!this.currentVisita.comentario) {
            this.show('El comentario de la visita es obligatorio!!');
            return false;
        }
        return true;
    }
    quitarVisitaDePendientesPorVisitar() {
        const catalogoVisitasPendientes = this.catalogService.getCatalogByName('visitasPendientes');
        let visitasPendientes = src_app_utils_objectUtils__WEBPACK_IMPORTED_MODULE_9__.ObjectUtils.getObjectCopy(catalogoVisitasPendientes);
        console.log(catalogoVisitasPendientes);
        if (visitasPendientes.diasCiclo) {
            visitasPendientes.diasCiclo.forEach(dc => {
                if (dc.rutas && dc.rutas.length > 0) {
                    const index = dc.rutas.findIndex(r => r.idUnidadVisita == this.currentVisita.idUnidadVisita
                        && r.tipo == this.currentVisita.tipoUnidad);
                    if (index > -1) {
                        dc.rutas.splice(index, 1);
                    }
                }
            });
        }
        console.log(visitasPendientes);
        this.catalogService.setLocalCatalog('visitasPendientes', visitasPendientes);
    }
    encerarPantalla() {
        console.log('encerar pantalla!!');
        this.currentVisita = {};
        this.currentVisita.lineas = [];
        this.currentArticulo = {};
        this.currentControlExhibicion = {};
    }
    tomarFoto() {
        this.photoService.takePhoto();
    }
};
RegistroVMPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.AlertController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_13__.Router },
    { type: src_app_services_photo_service__WEBPACK_IMPORTED_MODULE_6__.PhotoService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.ActionSheetController },
    { type: src_app_services_representanteServices__WEBPACK_IMPORTED_MODULE_7__.RepresentanteServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_3__.CatalogServices },
    { type: src_app_services_notificationServices__WEBPACK_IMPORTED_MODULE_5__.NotificationServices },
    { type: src_app_services_visitaServices__WEBPACK_IMPORTED_MODULE_8__.VisitaServices },
    { type: src_app_services_headerServices__WEBPACK_IMPORTED_MODULE_4__.HeaderServices }
];
RegistroVMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_11__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_14__.Component)({
        selector: 'app-registro-vm',
        template: _registro_vm_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_registro_vm_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], RegistroVMPage);



/***/ }),

/***/ 61957:
/*!*******************************************!*\
  !*** ./src/app/services/photo.service.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PhotoService": () => (/* binding */ PhotoService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _capacitor_camera__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/camera */ 4241);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 92218);



//import { Filesystem, Directory } from '@capacitor/filesystem';
//import { Preferences } from '@capacitor/preferences';

let PhotoService = class PhotoService {
    constructor() {
        this._photoTaked = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    }
    getPhoto(data) {
        return 'data:image/png;base64,' + data;
    }
    takePhoto() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__awaiter)(this, void 0, void 0, function* () {
            const image = yield _capacitor_camera__WEBPACK_IMPORTED_MODULE_0__.Camera.getPhoto({
                quality: 90,
                allowEditing: true,
                resultType: _capacitor_camera__WEBPACK_IMPORTED_MODULE_0__.CameraResultType.Base64
            });
            var data = image.base64String;
            if (data) {
                this._photoTaked.next(data);
            }
        });
    }
    ;
    onPhotoTaked() {
        return this._photoTaked.asObservable();
    }
};
PhotoService.ctorParameters = () => [];
PhotoService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
        providedIn: 'root'
    })
], PhotoService);



/***/ }),

/***/ 34830:
/*!****************************************************************!*\
  !*** ./node_modules/@capacitor/camera/dist/esm/definitions.js ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CameraSource": () => (/* binding */ CameraSource),
/* harmony export */   "CameraDirection": () => (/* binding */ CameraDirection),
/* harmony export */   "CameraResultType": () => (/* binding */ CameraResultType)
/* harmony export */ });
var CameraSource;
(function (CameraSource) {
    /**
     * Prompts the user to select either the photo album or take a photo.
     */
    CameraSource["Prompt"] = "PROMPT";
    /**
     * Take a new photo using the camera.
     */
    CameraSource["Camera"] = "CAMERA";
    /**
     * Pick an existing photo fron the gallery or photo album.
     */
    CameraSource["Photos"] = "PHOTOS";
})(CameraSource || (CameraSource = {}));
var CameraDirection;
(function (CameraDirection) {
    CameraDirection["Rear"] = "REAR";
    CameraDirection["Front"] = "FRONT";
})(CameraDirection || (CameraDirection = {}));
var CameraResultType;
(function (CameraResultType) {
    CameraResultType["Uri"] = "uri";
    CameraResultType["Base64"] = "base64";
    CameraResultType["DataUrl"] = "dataUrl";
})(CameraResultType || (CameraResultType = {}));


/***/ }),

/***/ 4241:
/*!**********************************************************!*\
  !*** ./node_modules/@capacitor/camera/dist/esm/index.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CameraDirection": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraDirection),
/* harmony export */   "CameraResultType": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraResultType),
/* harmony export */   "CameraSource": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.CameraSource),
/* harmony export */   "Camera": () => (/* binding */ Camera)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 26549);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 34830);

const Camera = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('Camera', {
    web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_camera_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 71327)).then(m => new m.CameraWeb()),
});




/***/ }),

/***/ 70122:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/registro-vm/registro-vm.page.scss?ngResource ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = "@charset \"UTF-8\";\nion-item-divider {\n  --background: #0c1548;\n  /* Fondo verde */\n  color: white;\n  /* Texto blanco */\n}\n.subtitulo {\n  font-weight: bold;\n}\n.boton {\n  --background: #0c1548;\n  /* Cambia el color de fondo del botón */\n  --ion-color-base: #ffffff;\n  /* Cambia el color del texto del botón */\n  --border-radius: 12px;\n}\n.wrap {\n  text-wrap: wrap;\n}\nion-radio {\n  width: 30px;\n  height: 30px;\n}\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n.orderItem {\n  font-size: 12px;\n  text-align: center;\n  padding-left: 10px;\n  padding-right: 10px;\n  font-weight: lighter;\n}\n.orderItemHeader {\n  font-size: 14px;\n  text-align: center;\n  font-weight: bold;\n}\n.productName {\n  font-size: 14px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlZ2lzdHJvLXZtLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEI7RUFDRSxxQkFBQTtFQUF1QixnQkFBQTtFQUN2QixZQUFBO0VBQWMsaUJBQUE7QUFJaEI7QUFGQTtFQUNFLGlCQUFBO0FBS0Y7QUFIQTtFQUNJLHFCQUFBO0VBQXVCLHVDQUFBO0VBQ3ZCLHlCQUFBO0VBQTJCLHdDQUFBO0VBQzNCLHFCQUFBO0FBUUo7QUFORTtFQUNJLGVBQUE7QUFTTjtBQVBJO0VBQ0ksV0FBQTtFQUNBLFlBQUE7QUFVUjtBQVBNO0VBQ0Usa0JBQUE7RUFDQSxzQkFBQTtBQVVSO0FBUE07RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBVVI7QUFQTTtFQUNFLG1CQUFBO0VBQ0EseUJBQUE7QUFVUjtBQVBNO0VBQ0UsVUFBQTtFQUNBLFlBQUE7RUFFQSw2QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFFQSx3QkFBQTtBQVFSO0FBTkE7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0Esb0JBQUE7QUFTSjtBQVBBO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7QUFVSjtBQVJBO0VBQ0ksZUFBQTtBQVdKIiwiZmlsZSI6InJlZ2lzdHJvLXZtLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImlvbi1pdGVtLWRpdmlkZXIge1xuICAtLWJhY2tncm91bmQ6ICMwYzE1NDg7IC8qIEZvbmRvIHZlcmRlICovXG4gIGNvbG9yOiB3aGl0ZTsgLyogVGV4dG8gYmxhbmNvICovXG59XG4uc3VidGl0dWxve1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cbi5ib3RvbntcbiAgICAtLWJhY2tncm91bmQ6ICMwYzE1NDg7IC8qIENhbWJpYSBlbCBjb2xvciBkZSBmb25kbyBkZWwgYm90w7NuICovXG4gICAgLS1pb24tY29sb3ItYmFzZTogI2ZmZmZmZjsgLyogQ2FtYmlhIGVsIGNvbG9yIGRlbCB0ZXh0byBkZWwgYm90w7NuICovXG4gICAgLS1ib3JkZXItcmFkaXVzOiAxMnB4O1xuICB9XG4gIC53cmFwIHtcbiAgICAgIHRleHQtd3JhcDogd3JhcDtcbiAgICB9XG4gICAgaW9uLXJhZGlvIHtcbiAgICAgICAgd2lkdGg6IDMwcHg7XG4gICAgICAgIGhlaWdodDogMzBweDtcbiAgICAgIH1cbiAgICAgIFxuICAgICAgaW9uLXJhZGlvOjpwYXJ0KGNvbnRhaW5lcikge1xuICAgICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgICAgIGJvcmRlcjogMnB4IHNvbGlkICNkZGQ7XG4gICAgICB9XG4gICAgICBcbiAgICAgIGlvbi1yYWRpbzo6cGFydChtYXJrKSB7XG4gICAgICAgIGJhY2tncm91bmQ6IG5vbmU7XG4gICAgICAgIHRyYW5zaXRpb246IG5vbmU7XG4gICAgICAgIHRyYW5zZm9ybTogbm9uZTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogMDtcbiAgICAgIH1cbiAgICAgIFxuICAgICAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQoY29udGFpbmVyKSB7XG4gICAgICAgIGJhY2tncm91bmQ6ICM2ODE1ZWM7XG4gICAgICAgIGJvcmRlci1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gICAgICB9XG4gICAgICBcbiAgICAgIGlvbi1yYWRpby5yYWRpby1jaGVja2VkOjpwYXJ0KG1hcmspIHtcbiAgICAgICAgd2lkdGg6IDZweDtcbiAgICAgICAgaGVpZ2h0OiAxMHB4O1xuICAgICAgXG4gICAgICAgIGJvcmRlci13aWR0aDogMHB4IDJweCAycHggMHB4O1xuICAgICAgICBib3JkZXItc3R5bGU6IHNvbGlkO1xuICAgICAgICBib3JkZXItY29sb3I6ICNmZmY7XG4gICAgICBcbiAgICAgICAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xuICAgICAgfVxuLm9yZGVySXRlbXtcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIHBhZGRpbmctbGVmdDogMTBweDtcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBsaWdodGVyO1xufVxuLm9yZGVySXRlbUhlYWRlcntcbiAgICBmb250LXNpemU6IDE0cHg7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLnByb2R1Y3ROYW1le1xuICAgIGZvbnQtc2l6ZTogMTRweDtcbn1cblxuIl19 */";

/***/ }),

/***/ 92744:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/registro-vm/registro-vm.page.html?ngResource ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\n  <ion-item-group *ngIf=\"currentVisita\">\n    <ion-item>\n      <h2>Ciclo Visita: {{currentVisita.ciclo}}</h2>\n    </ion-item>\n    <ion-item *ngIf=\"currentVisita.fechaVisita\">\n      <b>Fecha Visita:</b>&nbsp;{{currentVisita.fechaVisita}}\n    </ion-item>\n    <div *ngIf=\"!editando && !editandoCE\">\n      <!-- Detalle de la unidad visitada-->\n      <ion-accordion-group>\n        <ion-accordion>\n          <ion-item slot=\"header\" color=\"light\">\n            <b>{{tituloUnidad}}: {{currentVisita.unidadVisita}}</b>\n          </ion-item>\n          <ion-list slot=\"content\" >\n            <app-fichero [detalleUnidad] = \"detalleUnidad\" [tipoUnidad]=\"currentVisita.tipoUnidad\"></app-fichero>\n          </ion-list>\n        </ion-accordion>\n      </ion-accordion-group>\n      <!-- Detalle Articulos Entregados Visita -->\n      \n      <ion-item-group >\n        <ion-item *ngIf=\"tituloUnidad=='Farmacia'\">\n          <ion-label position=\"floating\">Persona(s) a la(s) que visito:</ion-label>\n          <ion-input [(ngModel)]=\"currentVisita.personasVisita\"></ion-input>\n        </ion-item>\n        <ion-item-divider>\n          <ion-label>Entrega de Producto</ion-label>\n        </ion-item-divider>\n        <ion-item>\n          <span class=\"subtitulo\">Tipo Articulo :</span>\n        </ion-item>\n        <ion-radio-group [(ngModel)]=\"tipoArticuloSeleccionado\" (ionChange)=\"onTipoProductoChange($event)\">\n          <ion-item *ngFor=\"let tipo of tipoArticulo\">\n            <ion-label class=\"wrap\">\n              {{tipo}}\n            </ion-label>\n            <ion-radio [value]=\"tipo\"></ion-radio>\n          </ion-item>\n        </ion-radio-group>\n        <!-- Agregar Otro Artículo Visita-->\n        <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\">\n          <ion-button \n            fill=\"outline\" (click)=\"agregarArticuloVisita()\">Agregar</ion-button>\n        </div>\n        <ion-item *ngIf=\"currentVisita.lineas && currentVisita.lineas.length>0\">\n          <span class=\"subtitulo\">Artículos Entregados:</span>\n        </ion-item>\n        <ion-item-sliding #slidingItem *ngFor=\"let l of currentVisita.lineas\">\n          <ion-item>\n            <div style=\"width: 100%;\">\n              <table width=\"100%\">\n                <tr>\n                  <td width=\"80%\" class=\"productName\">{{l.articulo.name}}</td>\n                  <td valign=\"top\">\n                    <table>\n                      <tr>\n                        <td class=\"orderItemHeader\">Cantidad:</td>\n                      </tr>\n                      <tr>\n                        <td class=\"orderItem\" >\n                          {{l.cantidad}}\n                        </td>\n                      </tr>\n                    </table>\n                  </td>\n                </tr>\n              </table>\n            </div>\n          </ion-item>\n          <ion-item-options *ngIf=\"!currentVisita.esPrevisita\">\n            <ion-item-option (click)=\"edit(l)\">\n              Editar\n            </ion-item-option>\n            <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrar(l,false)\">\n              Borrar\n            </ion-item-option>\n          </ion-item-options>\n        </ion-item-sliding>\n      </ion-item-group>\n      \n      <!-- Detalle Articulos Control Exhibición -->\n      <div *ngIf=\"currentVisita.tipoUnidad=='farmacia'\">\n        <ion-item-group >\n          <ion-item-divider>\n            <ion-label>Control y Exhición de Productos</ion-label>\n          </ion-item-divider>\n          <ion-item>\n            <span class=\"subtitulo\">Tipo Exhibición :</span>\n          </ion-item>\n          <ion-radio-group [(ngModel)]=\"this.currentControlExhibicion.tipoCE\" (ionChange)=\"setArticuloCE($event)\">\n            <ion-item *ngFor=\"let tipo of tipoCE\">\n              <ion-label class=\"wrap\">\n                {{tipo}}\n              </ion-label>\n              <ion-radio [value]=\"tipo\"></ion-radio>\n            </ion-item>\n          </ion-radio-group>\n          <!-- Agregar Registro Control Exhibición -->\n          <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\">\n            <ion-button \n              fill=\"outline\" (click)=\"agregarArticuloCE()\">Agregar</ion-button>\n          </div>\n          <ion-item-sliding #slidingItem *ngFor=\"let l of currentVisita.lineasCE\">\n            <ion-item>\n              <div style=\"width: 100%;\">\n                <table width=\"100%\">\n                  <tr>\n                    <td width=\"60%\" class=\"productName\">{{l.articulo.name}}</td>\n                    <td valign=\"top\">\n                      <table>\n                        <tr>\n                          <td class=\"orderItemHeader\">Tipo:</td>\n                        </tr>\n                        <tr>\n                          <td class=\"orderItem\" >\n                            {{l.tipoCE}}\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                    <td valign=\"top\">\n                      <table>\n                        <tr>\n                          <td class=\"orderItemHeader\">Cantidad:</td>\n                        </tr>\n                        <tr>\n                          <td class=\"orderItem\" >\n                            {{l.cantidad}}\n                          </td>\n                        </tr>\n                      </table>\n                    </td>\n                  </tr>\n                </table>\n              </div>\n            </ion-item>\n            <ion-item-options *ngIf=\"!currentVisita.esPrevisita\">\n              <ion-item-option (click)=\"editCE(l)\">\n                Editar\n              </ion-item-option>\n              <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrar(l,true)\">\n                Borrar\n              </ion-item-option>\n            </ion-item-options>\n          </ion-item-sliding>\n        </ion-item-group>\n        \n      </div>\n      <!-- Comentarios y guardar -->\n      <div>\n        <ion-item-divider>\n          <ion-label>\n            Resumen Visita\n          </ion-label>\n        </ion-item-divider>\n        <ion-item>\n          <ion-label position=\"floating\">Comentario / Compromiso:</ion-label>\n          <ion-textarea [(ngModel)]=\"currentVisita.comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\n        </ion-item>\n        <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\">\n          <ion-button class=\"boton\" (click)=\"guardar()\">Guardar Offline</ion-button>\n        </div>\n        \n      </div>\n    </div>\n    \n    <!-- Agregar nuevo artículo Visita-->\n    <div *ngIf=\"editando\">\n      <app-search-combo *ngIf=\"tipoArticuloSeleccionado=='Muestra Médica'\" [data]=\"especialidades\"\n      [(selectedItem)]=\"currentEspecialidad\"\n       label=\"Especialidad\"\n       (selectedItemChange)=\"onEspecialidadChange($event)\" (onCancel)=\"onEspecialidadClear($event)\"></app-search-combo>\n      <app-search-combo [data]=\"articulos\"\n      [(selectedItem)]=\"currentArticulo.articulo\"\n       label=\"Artículo\"\n       (selectedItemChange)=\"onArticuloChange($event)\"></app-search-combo>\n     <ion-item>\n       <ion-label>Cantidad:</ion-label>\n       <ion-input type=\"number\" [(ngModel)]=\"currentArticulo.cantidad\"></ion-input>\n     </ion-item>\n     <div style=\"text-align: center;\">\n       <ion-button fill=\"outline\" (click)=\"guardarArticulo()\" *ngIf=\"!editando\">Agregar</ion-button>\n       <ion-button fill=\"outline\" (click)=\"guardarArticulo()\" *ngIf=\"editando\">Aceptar</ion-button>\n       <ion-button fill=\"outline\" *ngIf=\"editando\" (click)=\"cancelar()\">Cancelar</ion-button>\n     </div>\n    </div>\n    <!-- Agregar nuevo artículo Control de Exhibición-->\n    <div *ngIf=\"editandoCE\">\n     <app-search-combo *ngIf=\"articulosCE && articulosCE.length>0\" [data]=\"articulosCE\"\n      [(selectedItem)]=\"currentControlExhibicion.articulo\"\n       [label]=\"currentControlExhibicion.tipoCE\"\n       (selectedItemChange)=\"onArticuloCEChange($event)\"></app-search-combo>\n     <ion-item>\n       <ion-label>Cantidad:</ion-label>\n       <ion-input type=\"number\" [(ngModel)]=\"currentControlExhibicion.cantidad\"></ion-input>\n     </ion-item>\n     <ion-item *ngIf=\"this.currentControlExhibicion.tipoCE!='Alquileres'\">\n      <ion-label>Precio:</ion-label>\n      <ion-input type=\"number\" [(ngModel)]=\"currentControlExhibicion.precio\"></ion-input>\n     </ion-item>\n     <!--ion-item>\n      <ion-label >\n        Estado: \n      </ion-label>\n      <ion-select [(ngModel)]=\"currentControlExhibicion.estadoArticuloCE\">\n        <ion-select-option *ngFor=\"let estado of estadoArticuloCE\" [value]=\"estado\">{{estado}}</ion-select-option>\n      </ion-select>\n     </ion-item-->\n     <ion-item>\n      <ion-label position=\"floating\">Comentario (Material Promocional Competencia):</ion-label>\n      <ion-textarea [(ngModel)]=\"currentControlExhibicion.comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\n     </ion-item>\n     <ion-img *ngIf=\"currentControlExhibicion.foto\" [src]=\"photoService.getPhoto(currentControlExhibicion.foto)\"></ion-img>\n     <ion-button expand=\"block\" fill=\"clear\" (click)=\"tomarFoto();\">\n      <ion-icon name=\"camera\"></ion-icon>\n      Tomar Foto\n     </ion-button>\n     <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\"> \n       <ion-button fill=\"outline\" (click)=\"guardarArticuloCE()\" *ngIf=\"!editandoCE\">Agregar</ion-button>\n       <ion-button fill=\"outline\" (click)=\"guardarArticuloCE()\" *ngIf=\"editandoCE\">Aceptar</ion-button>\n       <ion-button fill=\"outline\" *ngIf=\"editandoCE\" (click)=\"cancelarCE()\">Cancelar</ion-button>\n     </div>\n    </div>\n  </ion-item-group>\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_vmf_visita_registro-vm_registro-vm-routing_module_ts.js.map