import { Component } from '@angular/core';
import { HeaderServices } from '../services/headerServices';
import { TabServices, eTabItem } from '../services/tabServices';
import { NotificationServices } from '../services/notificationServices';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage{
  numNotifications:number=0;
  constructor(private headerServices: HeaderServices, 
              private tabService: TabServices,
              //private 
              private notificacionService: NotificationServices) {
    this.notificacionService.onNumNofificationChange().subscribe(numNotifications=>{
      this.numNotifications=numNotifications;
    });
    notificacionService.prepareNotifications();
  }
  changeTitle(title){
    this.headerServices.changeTitle.next(title);
    this.headerServices.showBackToClient.next(false);
    
  }
  selectTab(title){
    this.changeTitle(title);
    switch(title){
      case 'Notificaciones':
        this.tabService.selectTab(eTabItem.Notification);
        break;
    }
  }
}
