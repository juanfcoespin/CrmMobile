import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController } from '@ionic/angular';
import { HeaderServices } from '../services/headerServices';

import { NotificationServices } from '../services/notificationServices';
import { OrderServices } from '../services/orderServices';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage{
  numNotifications:number=0;
  selectedConfig:boolean=false;
  homeCss='selected';
  clientCss='unselected';
  notificationCss='unselected';
  configCss='unselected';
  constructor(private headerServices: HeaderServices, 
              private notificacionService: NotificationServices,
              private orderService: OrderServices,
              private route: Router,
              public actionSheetController: ActionSheetController) {
    this.notificacionService.onNumNofificationChange().subscribe(numNotifications=>{
      this.numNotifications=numNotifications;
    });
    notificacionService.prepareNotifications();
  }
  changeTitle(title){
    this.headerServices.changeTitle.next(title);
    this.headerServices.showBackToClient.next(false);
  }
  selectTab(tabTitle){
    if(!this.orderService.isEditing){
      this.changeTitle(tabTitle);
      this.goTo(tabTitle);
    }else{
      this.presentActionSheet(tabTitle);
    }
  }
  goTo(tabTitle){
    let url=null;
    switch(tabTitle){
      case 'Inicio':
        url='tabs/home';
        this.homeCss='selected';
        this.clientCss='unselected';
        this.notificationCss='unselected';
        this.configCss='unselected';
        break;
      case 'Cliente':
        url='tabs/client';
        this.homeCss='unselected';
        this.clientCss='selected';
        this.notificationCss='unselected';
        this.configCss='unselected';
        break;
      case 'Notificaciones':
        url='tabs/notification';
        this.homeCss='unselected';
        this.clientCss='unselected';
        this.notificationCss='selected';
        this.configCss='unselected';
        break;
      case 'Configuraciones':
        url='tabs/config';
        this.homeCss='unselected';
        this.clientCss='unselected';
        this.notificationCss='unselected';
        this.configCss='selected';
        break;
    }
    if(url){
      this.route.navigateByUrl(url);
    }
  }
  async presentActionSheet(tabTitle) {
    const actionSheet = await this.actionSheetController.create({
      header: 'Si abandona esta página se perderá el pedido. Está seguro de continuar sin guardar?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Si',
        handler: () => {
          this.orderService.isEditing=false;
          this.selectTab(tabTitle);
        }
      }, {
        text: 'No',
        role: 'cancel'
      }]
    });
    await actionSheet.present();
  }
  
}
