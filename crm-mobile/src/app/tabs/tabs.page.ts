import { Component } from '@angular/core';
import { HeaderServices } from '../services/headerServices';
import { TabServices, eTabItem } from '../services/tabServices';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage{
  constructor(private headerServices: HeaderServices, private tabService: TabServices) {
    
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
