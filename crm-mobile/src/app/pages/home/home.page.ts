import { Component, OnInit } from '@angular/core';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';
import { Router } from '@angular/router';
import { HeaderServices } from 'src/app/services/headerServices';
import { TabServices } from 'src/app/services/tabServices';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage extends BasePage implements OnInit {
  menu:any[]=[
    {name: 'Cliente', description: 'Menu de clientes', icon:'person-circle-outline'},
    {name: 'Cartera Total',  description: 'Revisión general de cartera', icon:'search'},
    {name: 'Productos', description: 'Información general y catálogo de productos', icon:'albums-outline'},
    {name: 'Pedidos Enviados', description: 'Pedidos Enviados a planta central', icon:'cloud-upload-outline'}
  ]
  constructor(ac:AlertController, 
              private route: Router, 
              private headerService: HeaderServices,
              private tabService: TabServices) { 
    super(ac);
  }

  ngOnInit() {}
  goToPage(menuItemName){
    this.headerService.changeTitle.next(menuItemName);
    if(menuItemName=='Cliente'){
      this.tabService.marcAsTouched('Cliente');
      this.route.navigateByUrl('tabs/client');
    }
    if(menuItemName=='Cartera Total')
      this.route.navigateByUrl('tabs/carteraTotal');
    if(menuItemName=='Productos')
      this.route.navigateByUrl('tabs/product');
    
    if(menuItemName=='Pedidos Enviados')
      this.route.navigateByUrl('tabs/order_report');
  }

}
