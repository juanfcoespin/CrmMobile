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

/***/ 70122:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/registro-vm/registro-vm.page.scss?ngResource ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = "@charset \"UTF-8\";\nion-item-divider {\n  --background: #0c1548;\n  /* Fondo verde */\n  color: white;\n  /* Texto blanco */\n}\n.subtitulo {\n  font-weight: bold;\n}\n.boton {\n  --background: #0c1548;\n  /* Cambia el color de fondo del botón */\n  --ion-color-base: #ffffff;\n  /* Cambia el color del texto del botón */\n  --border-radius: 12px;\n}\n.wrap {\n  text-wrap: wrap;\n}\nion-radio {\n  width: 30px;\n  height: 30px;\n}\nion-radio::part(container) {\n  border-radius: 8px;\n  border: 2px solid #ddd;\n}\nion-radio::part(mark) {\n  background: none;\n  transition: none;\n  transform: none;\n  border-radius: 0;\n}\nion-radio.radio-checked::part(container) {\n  background: #6815ec;\n  border-color: transparent;\n}\nion-radio.radio-checked::part(mark) {\n  width: 6px;\n  height: 10px;\n  border-width: 0px 2px 2px 0px;\n  border-style: solid;\n  border-color: #fff;\n  transform: rotate(45deg);\n}\n.orderItem {\n  font-size: 12px;\n  text-align: center;\n  padding-left: 10px;\n  padding-right: 10px;\n  font-weight: lighter;\n}\n.orderItemHeader {\n  font-size: 14px;\n  text-align: center;\n  font-weight: bold;\n}\n.productName {\n  font-size: 14px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlZ2lzdHJvLXZtLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxnQkFBZ0I7QUFBaEI7RUFDRSxxQkFBQTtFQUF1QixnQkFBQTtFQUN2QixZQUFBO0VBQWMsaUJBQUE7QUFJaEI7QUFGQTtFQUNFLGlCQUFBO0FBS0Y7QUFIQTtFQUNJLHFCQUFBO0VBQXVCLHVDQUFBO0VBQ3ZCLHlCQUFBO0VBQTJCLHdDQUFBO0VBQzNCLHFCQUFBO0FBUUo7QUFORTtFQUNJLGVBQUE7QUFTTjtBQVBJO0VBQ0ksV0FBQTtFQUNBLFlBQUE7QUFVUjtBQVBNO0VBQ0Usa0JBQUE7RUFDQSxzQkFBQTtBQVVSO0FBUE07RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBVVI7QUFQTTtFQUNFLG1CQUFBO0VBQ0EseUJBQUE7QUFVUjtBQVBNO0VBQ0UsVUFBQTtFQUNBLFlBQUE7RUFFQSw2QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFFQSx3QkFBQTtBQVFSO0FBTkE7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0Esb0JBQUE7QUFTSjtBQVBBO0VBQ0ksZUFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7QUFVSjtBQVJBO0VBQ0ksZUFBQTtBQVdKIiwiZmlsZSI6InJlZ2lzdHJvLXZtLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImlvbi1pdGVtLWRpdmlkZXIge1xyXG4gIC0tYmFja2dyb3VuZDogIzBjMTU0ODsgLyogRm9uZG8gdmVyZGUgKi9cclxuICBjb2xvcjogd2hpdGU7IC8qIFRleHRvIGJsYW5jbyAqL1xyXG59XHJcbi5zdWJ0aXR1bG97XHJcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmJvdG9ue1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMGMxNTQ4OyAvKiBDYW1iaWEgZWwgY29sb3IgZGUgZm9uZG8gZGVsIGJvdMOzbiAqL1xyXG4gICAgLS1pb24tY29sb3ItYmFzZTogI2ZmZmZmZjsgLyogQ2FtYmlhIGVsIGNvbG9yIGRlbCB0ZXh0byBkZWwgYm90w7NuICovXHJcbiAgICAtLWJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgfVxyXG4gIC53cmFwIHtcclxuICAgICAgdGV4dC13cmFwOiB3cmFwO1xyXG4gICAgfVxyXG4gICAgaW9uLXJhZGlvIHtcclxuICAgICAgICB3aWR0aDogMzBweDtcclxuICAgICAgICBoZWlnaHQ6IDMwcHg7XHJcbiAgICAgIH1cclxuICAgICAgXHJcbiAgICAgIGlvbi1yYWRpbzo6cGFydChjb250YWluZXIpIHtcclxuICAgICAgICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgICAgICAgYm9yZGVyOiAycHggc29saWQgI2RkZDtcclxuICAgICAgfVxyXG4gICAgICBcclxuICAgICAgaW9uLXJhZGlvOjpwYXJ0KG1hcmspIHtcclxuICAgICAgICBiYWNrZ3JvdW5kOiBub25lO1xyXG4gICAgICAgIHRyYW5zaXRpb246IG5vbmU7XHJcbiAgICAgICAgdHJhbnNmb3JtOiBub25lO1xyXG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgICAgIH1cclxuICAgICAgXHJcbiAgICAgIGlvbi1yYWRpby5yYWRpby1jaGVja2VkOjpwYXJ0KGNvbnRhaW5lcikge1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICM2ODE1ZWM7XHJcbiAgICAgICAgYm9yZGVyLWNvbG9yOiB0cmFuc3BhcmVudDtcclxuICAgICAgfVxyXG4gICAgICBcclxuICAgICAgaW9uLXJhZGlvLnJhZGlvLWNoZWNrZWQ6OnBhcnQobWFyaykge1xyXG4gICAgICAgIHdpZHRoOiA2cHg7XHJcbiAgICAgICAgaGVpZ2h0OiAxMHB4O1xyXG4gICAgICBcclxuICAgICAgICBib3JkZXItd2lkdGg6IDBweCAycHggMnB4IDBweDtcclxuICAgICAgICBib3JkZXItc3R5bGU6IHNvbGlkO1xyXG4gICAgICAgIGJvcmRlci1jb2xvcjogI2ZmZjtcclxuICAgICAgXHJcbiAgICAgICAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xyXG4gICAgICB9XHJcbi5vcmRlckl0ZW17XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDEwcHg7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxMHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGxpZ2h0ZXI7XHJcbn1cclxuLm9yZGVySXRlbUhlYWRlcntcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG59XHJcbi5wcm9kdWN0TmFtZXtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxufVxyXG5cclxuIl19 */";

/***/ }),

/***/ 92744:
/*!*******************************************************************************!*\
  !*** ./src/app/pages/vmf/visita/registro-vm/registro-vm.page.html?ngResource ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <ion-item-group *ngIf=\"currentVisita\">\r\n    <ion-item>\r\n      <h2>Ciclo Visita: {{currentVisita.ciclo}}</h2>\r\n    </ion-item>\r\n    <ion-item *ngIf=\"currentVisita.fechaVisita\">\r\n      <b>Fecha Visita:</b>&nbsp;{{currentVisita.fechaVisita}}\r\n    </ion-item>\r\n    <div *ngIf=\"!editando && !editandoCE\">\r\n      <!-- Detalle de la unidad visitada-->\r\n      <ion-accordion-group>\r\n        <ion-accordion>\r\n          <ion-item slot=\"header\" color=\"light\">\r\n            <b>{{tituloUnidad}}: {{currentVisita.unidadVisita}}</b>\r\n          </ion-item>\r\n          <ion-list slot=\"content\" >\r\n            <app-fichero [detalleUnidad] = \"detalleUnidad\" [tipoUnidad]=\"currentVisita.tipoUnidad\"></app-fichero>\r\n          </ion-list>\r\n        </ion-accordion>\r\n      </ion-accordion-group>\r\n      <!-- Detalle Articulos Entregados Visita -->\r\n      \r\n      <ion-item-group >\r\n        <ion-item *ngIf=\"tituloUnidad=='Farmacia'\">\r\n          <ion-label position=\"floating\">Persona(s) a la(s) que visito:</ion-label>\r\n          <ion-input [(ngModel)]=\"currentVisita.personasVisita\"></ion-input>\r\n        </ion-item>\r\n        <ion-item-divider>\r\n          <ion-label>Entrega de Producto</ion-label>\r\n        </ion-item-divider>\r\n        <ion-item>\r\n          <span class=\"subtitulo\">Tipo Articulo :</span>\r\n        </ion-item>\r\n        <ion-radio-group [(ngModel)]=\"tipoArticuloSeleccionado\" (ionChange)=\"onTipoProductoChange($event)\">\r\n          <ion-item *ngFor=\"let tipo of tipoArticulo\">\r\n            <ion-label class=\"wrap\">\r\n              {{tipo}}\r\n            </ion-label>\r\n            <ion-radio [value]=\"tipo\"></ion-radio>\r\n          </ion-item>\r\n        </ion-radio-group>\r\n        <!-- Agregar Otro Artículo Visita-->\r\n        <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\">\r\n          <ion-button \r\n            fill=\"outline\" (click)=\"agregarArticuloVisita()\">Agregar</ion-button>\r\n        </div>\r\n        <ion-item *ngIf=\"currentVisita.lineas && currentVisita.lineas.length>0\">\r\n          <span class=\"subtitulo\">Artículos Entregados:</span>\r\n        </ion-item>\r\n        <ion-item-sliding #slidingItem *ngFor=\"let l of currentVisita.lineas\">\r\n          <ion-item>\r\n            <div style=\"width: 100%;\">\r\n              <table width=\"100%\">\r\n                <tr>\r\n                  <td width=\"80%\" class=\"productName\">{{l.articulo.name}}</td>\r\n                  <td valign=\"top\">\r\n                    <table>\r\n                      <tr>\r\n                        <td class=\"orderItemHeader\">Cantidad:</td>\r\n                      </tr>\r\n                      <tr>\r\n                        <td class=\"orderItem\" >\r\n                          {{l.cantidad}}\r\n                        </td>\r\n                      </tr>\r\n                    </table>\r\n                  </td>\r\n                </tr>\r\n              </table>\r\n            </div>\r\n          </ion-item>\r\n          <ion-item-options *ngIf=\"!currentVisita.esPrevisita\">\r\n            <ion-item-option (click)=\"edit(l)\">\r\n              Editar\r\n            </ion-item-option>\r\n            <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrar(l,false)\">\r\n              Borrar\r\n            </ion-item-option>\r\n          </ion-item-options>\r\n        </ion-item-sliding>\r\n      </ion-item-group>\r\n      \r\n      <!-- Detalle Articulos Control Exhibición -->\r\n      <div *ngIf=\"currentVisita.tipoUnidad=='farmacia'\">\r\n        <ion-item-group >\r\n          <ion-item-divider>\r\n            <ion-label>Control y Exhición de Productos</ion-label>\r\n          </ion-item-divider>\r\n          <ion-item>\r\n            <span class=\"subtitulo\">Tipo Exhibición :</span>\r\n          </ion-item>\r\n          <ion-radio-group [(ngModel)]=\"this.currentControlExhibicion.tipoCE\" (ionChange)=\"setArticuloCE($event)\">\r\n            <ion-item *ngFor=\"let tipo of tipoCE\">\r\n              <ion-label class=\"wrap\">\r\n                {{tipo}}\r\n              </ion-label>\r\n              <ion-radio [value]=\"tipo\"></ion-radio>\r\n            </ion-item>\r\n          </ion-radio-group>\r\n          <!-- Agregar Registro Control Exhibición -->\r\n          <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\">\r\n            <ion-button \r\n              fill=\"outline\" (click)=\"agregarArticuloCE()\">Agregar</ion-button>\r\n          </div>\r\n          <ion-item-sliding #slidingItem *ngFor=\"let l of currentVisita.lineasCE\">\r\n            <ion-item>\r\n              <div style=\"width: 100%;\">\r\n                <table width=\"100%\">\r\n                  <tr>\r\n                    <td width=\"60%\" class=\"productName\">{{l.articulo.name}}</td>\r\n                    <td valign=\"top\">\r\n                      <table>\r\n                        <tr>\r\n                          <td class=\"orderItemHeader\">Tipo:</td>\r\n                        </tr>\r\n                        <tr>\r\n                          <td class=\"orderItem\" >\r\n                            {{l.tipoCE}}\r\n                          </td>\r\n                        </tr>\r\n                      </table>\r\n                    </td>\r\n                    <td valign=\"top\">\r\n                      <table>\r\n                        <tr>\r\n                          <td class=\"orderItemHeader\">Cantidad:</td>\r\n                        </tr>\r\n                        <tr>\r\n                          <td class=\"orderItem\" >\r\n                            {{l.cantidad}}\r\n                          </td>\r\n                        </tr>\r\n                      </table>\r\n                    </td>\r\n                  </tr>\r\n                </table>\r\n              </div>\r\n            </ion-item>\r\n            <ion-item-options *ngIf=\"!currentVisita.esPrevisita\">\r\n              <ion-item-option (click)=\"editCE(l)\">\r\n                Editar\r\n              </ion-item-option>\r\n              <ion-item-option style=\"background-color: red;\" (click)=\"deseaBorrar(l,true)\">\r\n                Borrar\r\n              </ion-item-option>\r\n            </ion-item-options>\r\n          </ion-item-sliding>\r\n        </ion-item-group>\r\n        \r\n      </div>\r\n      <!-- Comentarios y guardar -->\r\n      <div>\r\n        <ion-item-divider>\r\n          <ion-label>\r\n            Resumen Visita\r\n          </ion-label>\r\n        </ion-item-divider>\r\n        <ion-item>\r\n          <ion-label position=\"floating\">Comentario / Compromiso:</ion-label>\r\n          <ion-textarea [(ngModel)]=\"currentVisita.comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\r\n        </ion-item>\r\n        <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\">\r\n          <ion-button class=\"boton\" (click)=\"guardar()\">Guardar Offline</ion-button>\r\n        </div>\r\n        \r\n      </div>\r\n    </div>\r\n    \r\n    <!-- Agregar nuevo artículo Visita-->\r\n    <div *ngIf=\"editando\">\r\n      <app-search-combo *ngIf=\"tipoArticuloSeleccionado=='Muestra Médica'\" [data]=\"especialidades\"\r\n      [(selectedItem)]=\"currentEspecialidad\"\r\n       label=\"Especialidad\"\r\n       (selectedItemChange)=\"onEspecialidadChange($event)\" (onCancel)=\"onEspecialidadClear($event)\"></app-search-combo>\r\n      <app-search-combo [data]=\"articulos\"\r\n      [(selectedItem)]=\"currentArticulo.articulo\"\r\n       label=\"Artículo\"\r\n       (selectedItemChange)=\"onArticuloChange($event)\"></app-search-combo>\r\n     <ion-item>\r\n       <ion-label>Cantidad:</ion-label>\r\n       <ion-input type=\"number\" [(ngModel)]=\"currentArticulo.cantidad\"></ion-input>\r\n     </ion-item>\r\n     <div style=\"text-align: center;\">\r\n       <ion-button fill=\"outline\" (click)=\"guardarArticulo()\" *ngIf=\"!editando\">Agregar</ion-button>\r\n       <ion-button fill=\"outline\" (click)=\"guardarArticulo()\" *ngIf=\"editando\">Aceptar</ion-button>\r\n       <ion-button fill=\"outline\" *ngIf=\"editando\" (click)=\"cancelar()\">Cancelar</ion-button>\r\n     </div>\r\n    </div>\r\n    <!-- Agregar nuevo artículo Control de Exhibición-->\r\n    <div *ngIf=\"editandoCE\">\r\n     <app-search-combo *ngIf=\"articulosCE && articulosCE.length>0\" [data]=\"articulosCE\"\r\n      [(selectedItem)]=\"currentControlExhibicion.articulo\"\r\n       [label]=\"currentControlExhibicion.tipoCE\"\r\n       (selectedItemChange)=\"onArticuloCEChange($event)\"></app-search-combo>\r\n     <ion-item>\r\n       <ion-label>Cantidad:</ion-label>\r\n       <ion-input type=\"number\" [(ngModel)]=\"currentControlExhibicion.cantidad\"></ion-input>\r\n     </ion-item>\r\n     <ion-item *ngIf=\"this.currentControlExhibicion.tipoCE!='Alquileres'\">\r\n      <ion-label>Precio:</ion-label>\r\n      <ion-input type=\"number\" [(ngModel)]=\"currentControlExhibicion.precio\"></ion-input>\r\n     </ion-item>\r\n     <!--ion-item>\r\n      <ion-label >\r\n        Estado: \r\n      </ion-label>\r\n      <ion-select [(ngModel)]=\"currentControlExhibicion.estadoArticuloCE\">\r\n        <ion-select-option *ngFor=\"let estado of estadoArticuloCE\" [value]=\"estado\">{{estado}}</ion-select-option>\r\n      </ion-select>\r\n     </ion-item-->\r\n     <ion-item>\r\n      <ion-label position=\"floating\">Comentario (Material Promocional Competencia):</ion-label>\r\n      <ion-textarea [(ngModel)]=\"currentControlExhibicion.comentario\" placeholder=\"Ingrese aquí su comentario...\"></ion-textarea>\r\n     </ion-item>\r\n     <ion-img *ngIf=\"currentControlExhibicion.foto\" [src]=\"photoService.getPhoto(currentControlExhibicion.foto)\"></ion-img>\r\n     <ion-button expand=\"block\" fill=\"clear\" (click)=\"tomarFoto();\">\r\n      <ion-icon name=\"camera\"></ion-icon>\r\n      Tomar Foto\r\n     </ion-button>\r\n     <div style=\"text-align: center;\" *ngIf=\"!currentVisita.esPrevisita\"> \r\n       <ion-button fill=\"outline\" (click)=\"guardarArticuloCE()\" *ngIf=\"!editandoCE\">Agregar</ion-button>\r\n       <ion-button fill=\"outline\" (click)=\"guardarArticuloCE()\" *ngIf=\"editandoCE\">Aceptar</ion-button>\r\n       <ion-button fill=\"outline\" *ngIf=\"editandoCE\" (click)=\"cancelarCE()\">Cancelar</ion-button>\r\n     </div>\r\n    </div>\r\n  </ion-item-group>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=default-src_app_pages_vmf_visita_registro-vm_registro-vm-routing_module_ts.js.map