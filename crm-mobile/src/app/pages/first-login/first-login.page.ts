import { Component, OnInit } from '@angular/core';
import { NetworkServices } from 'src/app/services/networkServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { HttpClient } from '@angular/common/http';
import { StorageServices } from 'src/app/services/storageService';
import { Router } from '@angular/router';
import { UserServices } from 'src/app/services/userServices';
import { CatalogServices } from 'src/app/services/catalogServices';
import { LoginServices } from 'src/app/services/loginServices';

@Component({
  selector: 'app-first-login',
  templateUrl: './first-login.page.html',
  styleUrls: ['./first-login.page.scss'],
})
export class FirstLoginPage extends BasePage implements OnInit {

  online: boolean=false;
  loginForm: FormGroup;
  pinForm: FormGroup;
  hide:boolean=true;
  hidePin:boolean=true;
  hideConfirmationPin:boolean=true;
  busy:boolean=false;
  loged:boolean=false;
  times:number=0;
  
  constructor(
    ac:AlertController, networkService: NetworkServices, 
    private fb: FormBuilder, private http: HttpClient,
    private storageService: StorageServices, private router: Router,
    private userService: UserServices, private loginService: LoginServices,
    catalogService: CatalogServices) { 
      super(ac);
      this.initForms();
      networkService.onNetworkChange().subscribe(online=>this.online=online);
      catalogService.onCatalogsRemoved().subscribe(()=>{
        this.loged=false;
        this.initForms();
      });
  }
  ngOnInit() {
    
  }
  initForms(){
    this.setLoginForm();
    this.setPinForm();
  }
  setLoginForm(){
    this.loginForm = this.fb.group({
      User: [null, Validators.compose([
        Validators.required,
        Validators.minLength(4)
      ])],
      Pwd: [null, Validators.compose([
        Validators.required,
        Validators.minLength(6) 
      ])]
    });
  }
  setPinForm(){
    this.pinForm = this.fb.group({
      pin: [null, Validators.pattern('^[0-9][0-9][0-9][0-9]$')],
      confirmationPin: [null, Validators.pattern('^[0-9][0-9][0-9][0-9]$')]
    });
  }
  loginOnServer(){
    if(!this.validLogin())
      return;
    this.busy=true;
    this.loginService.login(this.loginForm.value).subscribe(resp=>{
      console.log(resp);
      this.busy=false;
      if(resp && resp.Nombre) //si es un usuario del AD
        this.saveUser(resp);
      else
        this.show('Usuario no registrado en el sistema, o contraseña incorrecta!!')
    },error=>{
      console.log('error first login');
      console.log(error);
      this.busy=false;
      this.show("Error de comunicación, intente mas tarde: ",'Error');
    });
  }
  isAdmin(resp){
    if(resp && resp.Perfiles){
      return resp.Perfiles.includes('Administrador') || resp.Perfiles.includes('Administrador Ventas');
    }
    return false;
  }
  saveUser(user){
    console.log('saveUser');
    let call=this.storageService.onObjSetted().subscribe(()=>{
      console.log('entro storage');
      call.unsubscribe();
      this.loged=true;
      console.log('Registre su pin para futuros accesos','Mensaje','Bienvenid@ '+user.Nombre);
      this.show('Registre su pin para futuros accesos','Mensaje','Bienvenid@ '+user.Nombre);
      this.userService.setNewUser(user);
    });
    this.userService.currentUser=user;
    this.storageService.setObject('user',user);
  }
  
  validLogin(){
    if(!this.online){
      this.show("Debe estar conectado a internet la primera vez que ingresa al sistema!!");
      return false;
    }
    if(this.loginForm.invalid){
      this.show("Debe ingresar correctamente su nombre de usuario y contraseña, recuerde que la contraseña tiene al menos 6 dígitos!!")
      return false;
    }
    return true;
  }
  pinRegistration(){
    if(this.validPin()){
      let pin=this.pinForm.value.pin;
      let call=this.storageService.onObjSetted().subscribe(()=>{
        call.unsubscribe();
        this.goToLoginPage(pin);
      });
      this.storageService.setObject('pin',pin);
    }
  }
  goToLoginPage(pin){
    this.userService.pin=pin;
    this.router.navigateByUrl('login');
  }
  validPin(){
    if(this.pinForm.invalid){
      this.show("El pin de acceso debe tener 4 números")
      return false;
    }
    if(this.pinForm.value.pin!=this.pinForm.value.confirmationPin){
      this.show("Los pin registrados no coinciden")
      return false;
    }
    return true;
  }
  
}
