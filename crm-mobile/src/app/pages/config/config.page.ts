import { Component, OnInit } from '@angular/core';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-config',
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
})
export class ConfigPage implements OnInit {

  
  constructor(public catalogServices: CatalogServices) { 
    
  }

  ngOnInit() {
  }
  sincronizarTodos(){
    console.log('sinc');
    this.catalogServices.sincronizarTodos();
  }
  

}
