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
  
  constructor(ac:AlertController, networkService: NetworkServices, 
              private fb: FormBuilder, private http: HttpClient,
              private storageService: StorageServices, private router: Router,
              private vendorService: VendorServices) { 
    super(ac);
    this.setLoginForm();
    this.setPinForm();
    networkService.onNetworkChange().subscribe(online=>this.online=online);
    let call=storageService.onValueArrived().subscribe(obj=>{
      console.log(obj);
      call.unsubscribe();
      if(obj){ 
        this.vendorService.pin=obj;
        this.goToLoginPage();
      }else{
        this.showForm=true;
      }
    });
  }
  ngOnInit() {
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
    console.log(this.loginForm.value);
    this.busy=true;
    const url=ConfigUtils.getUrlFromEndPointName('login');
    this.http.post<any>(url,this.loginForm.value).subscribe(resp=>{
        console.log(resp);
        this.busy=false;
        if(resp && resp.IdVendor>0){ //is a vendor
          this.show(' Registre su pin para futuros accesos','Mensaje','Bienvenido '+resp.Nombre);
          this.saveVendor(resp);
          this.loged=true;
        }
          
        else
          this.show('Usuario no registrado en el sistema!!')
      },error=>{
        this.busy=false;
        this.show("Error de comunicación, intente mas tarde",'Error');
      });

  }
  saveVendor(vendor) {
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
      console.log(this.pinForm.value);
      let pin=this.pinForm.value.pin;
      this.storageService.setObject('pin',pin);
      this.vendorService.pin=pin;
      this.goToLoginPage();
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
  goToLoginPage(){
    this.router.navigateByUrl('login');
  }
}
