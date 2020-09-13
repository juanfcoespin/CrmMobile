import { Component } from '@angular/core';
import { HeaderServices } from '../services/headerServices';

import { NotificationServices } from '../services/notificationServices';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage{
  numNotifications:number=0;
  constructor(private headerServices: HeaderServices, 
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
  }
}
