import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { RepresentanteServices } from 'src/app/services/representanteServices';

@Component({
  selector: 'app-registro-vm',
  templateUrl: './registro-vm.page.html',
  styleUrls: ['./registro-vm.page.scss'],
})
export class RegistroVMPage extends BasePage implements OnInit {
  
  currentVisita:any;
  inventario:any[];
  constructor(ac: AlertController, 
    public representanteService: RepresentanteServices,
    public catalogService:CatalogServices ) {
    super(ac);
    this.representanteService.onCurrentVisitaSet().subscribe(me=>{
      this.currentVisita=me;
    });
  }

  ngOnInit() {
    this.inventario = this.catalogService.getCatalogByName('inventario');
    console.log(this.inventario);
  }

  guardar(){
    console.log(this.currentVisita);
  }

}
