import { Component, OnInit } from '@angular/core';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';
import { Router } from '@angular/router';
import { HeaderServices } from 'src/app/services/headerServices';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage  implements OnInit {
  menu:any[]=[
    {name: 'Cartera', description: 'Revisión general de cartera', icon:'search'},
    {name: 'Productos', description: 'Información general y catálogo de productos', icon:'albums-outline'},
    {name: 'Cliente', description: 'Menu de clientes', icon:'person-circle-outline'}
  ]
  constructor(private route: Router, private headerService: HeaderServices) { 
    
  }

  ngOnInit() {}
  goToPage(menuItemName){
    this.headerService.changeTitle.next(menuItemName);
    if(menuItemName=='Productos')
      this.route.navigateByUrl('tabs/product');
    if(menuItemName=='Cliente')
      this.route.navigateByUrl('tabs/client');
  }

}
