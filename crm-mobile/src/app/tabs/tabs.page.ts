import { Component } from '@angular/core';
import { HeaderServices } from '../services/headerServices';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage{
  constructor(private headerServices: HeaderServices) {
    
  }
  changeTitle(title){
    this.headerServices.changeTitle.next(title);
    this.headerServices.showBackToClient.next(false);
  }
}
