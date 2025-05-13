"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_first-login_first-login_module_ts"],{

/***/ 38515:
/*!*****************************************************************!*\
  !*** ./src/app/pages/first-login/first-login-routing.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FirstLoginPageRoutingModule": () => (/* binding */ FirstLoginPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var _first_login_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./first-login.page */ 21088);




const routes = [
    {
        path: '',
        component: _first_login_page__WEBPACK_IMPORTED_MODULE_0__.FirstLoginPage
    },
    {
        path: 'login',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_login_login_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../../pages/login/login.module */ 21053)).then(m => m.LoginPageModule)
    }
];
let FirstLoginPageRoutingModule = class FirstLoginPageRoutingModule {
};
FirstLoginPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], FirstLoginPageRoutingModule);



/***/ }),

/***/ 430:
/*!*********************************************************!*\
  !*** ./src/app/pages/first-login/first-login.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FirstLoginPageModule": () => (/* binding */ FirstLoginPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 36362);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _first_login_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./first-login-routing.module */ 38515);
/* harmony import */ var _first_login_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./first-login.page */ 21088);







let FirstLoginPageModule = class FirstLoginPageModule {
};
FirstLoginPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule,
            _first_login_routing_module__WEBPACK_IMPORTED_MODULE_0__.FirstLoginPageRoutingModule
        ],
        declarations: [_first_login_page__WEBPACK_IMPORTED_MODULE_1__.FirstLoginPage]
    })
], FirstLoginPageModule);



/***/ }),

/***/ 21088:
/*!*******************************************************!*\
  !*** ./src/app/pages/first-login/first-login.page.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FirstLoginPage": () => (/* binding */ FirstLoginPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! tslib */ 34929);
/* harmony import */ var _first_login_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./first-login.page.html?ngResource */ 65010);
/* harmony import */ var _first_login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./first-login.page.scss?ngResource */ 26374);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 3184);
/* harmony import */ var src_app_services_networkServices__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/networkServices */ 60404);
/* harmony import */ var _basePage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../basePage */ 94552);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 93819);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 90587);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common/http */ 28784);
/* harmony import */ var src_app_services_storageService__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/storageService */ 75532);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 52816);
/* harmony import */ var src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/userServices */ 48048);
/* harmony import */ var src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/services/catalogServices */ 32881);
/* harmony import */ var src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/loginServices */ 91581);














let FirstLoginPage = class FirstLoginPage extends _basePage__WEBPACK_IMPORTED_MODULE_3__.BasePage {
    constructor(ac, networkService, fb, http, storageService, router, userService, loginService, catalogService) {
        super(ac);
        this.fb = fb;
        this.http = http;
        this.storageService = storageService;
        this.router = router;
        this.userService = userService;
        this.loginService = loginService;
        this.online = false;
        this.hide = true;
        this.hidePin = true;
        this.hideConfirmationPin = true;
        this.busy = false;
        this.loged = false;
        this.times = 0;
        this.initForms();
        networkService.onNetworkChange().subscribe(online => this.online = online);
        catalogService.onCatalogsRemoved().subscribe(() => {
            this.loged = false;
            this.initForms();
        });
    }
    ngOnInit() {
    }
    initForms() {
        this.setLoginForm();
        this.setPinForm();
    }
    setLoginForm() {
        this.loginForm = this.fb.group({
            User: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.compose([
                    _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required,
                    _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.minLength(4)
                ])],
            Pwd: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.compose([
                    _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required,
                    _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.minLength(6)
                ])]
        });
    }
    setPinForm() {
        this.pinForm = this.fb.group({
            pin: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.pattern('^[0-9][0-9][0-9][0-9]$')],
            confirmationPin: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.pattern('^[0-9][0-9][0-9][0-9]$')]
        });
    }
    loginOnServer() {
        if (!this.validLogin())
            return;
        this.busy = true;
        this.loginService.login(this.loginForm.value).subscribe(resp => {
            console.log(resp);
            this.busy = false;
            if (resp && resp.Nombre) //si es un usuario del AD
                this.saveUser(resp);
            else
                this.show('Usuario no registrado en el sistema, o contraseña incorrecta!!');
        }, error => {
            console.log('error first login');
            console.log(error);
            this.busy = false;
            this.show("Error de comunicación, intente mas tarde: ", 'Error');
        });
    }
    isAdmin(resp) {
        if (resp && resp.Perfiles) {
            return resp.Perfiles.includes('Administrador') || resp.Perfiles.includes('Administrador Ventas');
        }
        return false;
    }
    saveUser(user) {
        console.log('saveUser');
        let call = this.storageService.onObjSetted().subscribe(() => {
            console.log('entro storage');
            call.unsubscribe();
            this.loged = true;
            console.log('Registre su pin para futuros accesos', 'Mensaje', 'Bienvenid@ ' + user.Nombre);
            this.show('Registre su pin para futuros accesos', 'Mensaje', 'Bienvenid@ ' + user.Nombre);
            this.userService.setNewUser(user);
        });
        this.userService.currentUser = user;
        this.storageService.setObject('user', user);
    }
    validLogin() {
        if (!this.online) {
            this.show("Debe estar conectado a internet la primera vez que ingresa al sistema!!");
            return false;
        }
        if (this.loginForm.invalid) {
            this.show("Debe ingresar correctamente su nombre de usuario y contraseña, recuerde que la contraseña tiene al menos 6 dígitos!!");
            return false;
        }
        return true;
    }
    pinRegistration() {
        if (this.validPin()) {
            let pin = this.pinForm.value.pin;
            let call = this.storageService.onObjSetted().subscribe(() => {
                call.unsubscribe();
                this.goToLoginPage(pin);
            });
            this.storageService.setObject('pin', pin);
        }
    }
    goToLoginPage(pin) {
        this.userService.pin = pin;
        this.router.navigateByUrl('login');
    }
    validPin() {
        if (this.pinForm.invalid) {
            this.show("El pin de acceso debe tener 4 números");
            return false;
        }
        if (this.pinForm.value.pin != this.pinForm.value.confirmationPin) {
            this.show("Los pin registrados no coinciden");
            return false;
        }
        return true;
    }
};
FirstLoginPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.AlertController },
    { type: src_app_services_networkServices__WEBPACK_IMPORTED_MODULE_2__.NetworkServices },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormBuilder },
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_10__.HttpClient },
    { type: src_app_services_storageService__WEBPACK_IMPORTED_MODULE_4__.StorageServices },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router },
    { type: src_app_services_userServices__WEBPACK_IMPORTED_MODULE_5__.UserServices },
    { type: src_app_services_loginServices__WEBPACK_IMPORTED_MODULE_7__.LoginServices },
    { type: src_app_services_catalogServices__WEBPACK_IMPORTED_MODULE_6__.CatalogServices }
];
FirstLoginPage = (0,tslib__WEBPACK_IMPORTED_MODULE_12__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_13__.Component)({
        selector: 'app-first-login',
        template: _first_login_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_first_login_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], FirstLoginPage);



/***/ }),

/***/ 26374:
/*!********************************************************************!*\
  !*** ./src/app/pages/first-login/first-login.page.scss?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "h2 {\n  text-align: center;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImZpcnN0LWxvZ2luLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0FBQ0oiLCJmaWxlIjoiZmlyc3QtbG9naW4ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaDJ7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn0iXX0= */";

/***/ }),

/***/ 65010:
/*!********************************************************************!*\
  !*** ./src/app/pages/first-login/first-login.page.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "<ion-content>\r\n  <form [formGroup]=\"loginForm\" *ngIf=\"!loged\">\r\n    <ion-item>\r\n      <ion-label position=\"floating\">Nombre de usuario</ion-label>\r\n      <ion-input formControlName=\"User\"></ion-input>\r\n    </ion-item>\r\n    <ion-item>\r\n      <table width=\"100%\">\r\n        <tr>\r\n          <td width=\"100%\">\r\n            <ion-label position=\"floating\">Contraseña</ion-label>\r\n            <ion-input [type]=\"hide ? 'password' : 'text'\" formControlName=\"Pwd\"></ion-input>\r\n          </td>\r\n          <td valign=\"bottom\">\r\n            <ion-button (click)=\"hide=!hide;\" fill=\"clear\">\r\n              <ion-icon [name]=\"hide ? 'eye-off-outline' : 'eye-outline'\"></ion-icon>      \r\n            </ion-button>\r\n          </td>\r\n        </tr>\r\n      </table>\r\n    </ion-item>\r\n    <div style=\"padding-top: 40px;\"></div>\r\n    <ion-button expand=\"block\" fill=\"clear\" (click)=\"loginOnServer();\" [attr.disabled]=\"busy\">\r\n      <ion-spinner *ngIf=\"busy\" name=\"crescent\"></ion-spinner>\r\n      {{busy? 'Ingresando...': 'Ingresar por Primera Vez'}}\r\n    </ion-button>\r\n  </form>\r\n  <form [formGroup]=\"pinForm\" *ngIf=\"loged\">\r\n    <h2>Registro de pin de acceso</h2>\r\n    <ion-item>\r\n      <table width=\"100%\">\r\n        <tr>\r\n          <td width=\"100%\">\r\n            <ion-label position=\"floating\">Pin (4 números)</ion-label>\r\n            <ion-input [type]=\"hidePin ? 'password' : 'number'\" formControlName=\"pin\"></ion-input>\r\n          </td>\r\n          <td valign=\"bottom\">\r\n            <ion-button (click)=\"hidePin=!hidePin;\" fill=\"clear\">\r\n              <ion-icon [name]=\"hidePin ? 'eye-off-outline' : 'eye-outline'\"></ion-icon>      \r\n            </ion-button>\r\n          </td>\r\n        </tr>\r\n      </table>\r\n    </ion-item>\r\n    <ion-item>\r\n      <table width=\"100%\">\r\n        <tr>\r\n          <td width=\"100%\">\r\n            <ion-label position=\"floating\">Confirmación Pin (4 números)</ion-label>\r\n            <ion-input [type]=\"hideConfirmationPin ? 'password' : 'number'\" formControlName=\"confirmationPin\"></ion-input>\r\n          </td>\r\n          <td valign=\"bottom\">\r\n            <ion-button (click)=\"hideConfirmationPin=!hideConfirmationPin;\" fill=\"clear\">\r\n              <ion-icon [name]=\"hideConfirmationPin ? 'eye-off-outline' : 'eye-outline'\"></ion-icon>      \r\n            </ion-button>\r\n          </td>\r\n        </tr>\r\n      </table>\r\n    </ion-item>\r\n    <div style=\"padding-top: 40px;\"></div>\r\n    <ion-button expand=\"block\" fill=\"clear\" (click)=\"pinRegistration();\">\r\n      Registrar Pin\r\n    </ion-button>\r\n  </form>\r\n</ion-content>\r\n\r\n\r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_first-login_first-login_module_ts.js.map