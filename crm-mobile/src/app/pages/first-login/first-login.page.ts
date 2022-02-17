import { Component, OnInit } from '@angular/core';
import { NetworkServices } from 'src/app/services/networkServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { HttpClient } from '@angular/common/http';
import { StorageServices } from 'src/app/services/storageService';
import { Router } from '@angular/router';
import { VendorServices } from 'src/app/services/vendorServices';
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
  showForm:boolean=false;
  loged:boolean=false;
  times:number=0;
  
  constructor(
    ac:AlertController, networkService: NetworkServices, 
    private fb: FormBuilder, private http: HttpClient,
    private storageService: StorageServices, private router: Router,
    private vendorService: VendorServices, private loginService: LoginServices,
    catalogService: CatalogServices) { 
      super(ac);
      this.initForms();
      networkService.onNetworkChange().subscribe(online=>this.online=online);
      catalogService.onCatalogsRemoved().subscribe(()=>{
        this.showForm=true;
        this.loged=false;
        this.initForms();
      });
    this.checkPin();
  }
  ngOnInit() {
    
  }
  initForms(){
    this.setLoginForm();
    this.setPinForm();
  }
  checkPin(){
    let call=this.storageService.onValueArrived().subscribe(obj=>{
      call.unsubscribe();
      if(obj){ 
        this.goToLoginPage(obj);
      }else{
        this.showForm=true;
      }
    });
    this.storageService.prepareGetObject('pin');//when pin is setted its means vendor too  
  }
  setLoginForm(){
    this.loginForm = this.fb.group({
      User: [null, Validators.compose([
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$') //email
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
      if(resp && (this.isAdmin(resp) || resp.IdVendor>0)) //is a vendor profile
        this.saveVendor(resp);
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
  saveVendor(vendor){
    let call=this.storageService.onObjSetted().subscribe(()=>{
      call.unsubscribe();
      this.loged=true;
      this.show('Registre su pin para futuros accesos','Mensaje','Bienvenido '+vendor.Nombre);
    });
    this.vendorService.currentVendor=vendor;
    this.storageService.setObject('vendor',vendor);
  }
  validLogin(){
    if(!this.online){
      this.show("Debe estar conectado a internet la primera vez que ingresa al sistema!!");
      return false;
    }
    if(this.loginForm.invalid){
      this.show("Debe ingresar correctamente su correo y contraseña, recuerde que la contraseña tiene al menos 6 dígitos!!")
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
  goToLoginPage(pin){
    this.vendorService.pin=pin;
    this.router.navigateByUrl('login');
  }
}
