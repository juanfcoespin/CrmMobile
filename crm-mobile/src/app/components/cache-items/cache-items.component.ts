import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { NotificationServices } from 'src/app/services/notificationServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-cache-items',
  templateUrl: './cache-items.component.html',
  styleUrls: ['./cache-items.component.scss'],
})
export class CacheItemsComponent extends BasePage implements OnInit {
  busy:boolean=false;
  @Input()
  items: any[]=[];
  deleteItemPressed:boolean=false;
  constructor(public ac: AlertController, 
    public actionSheetController: ActionSheetController,
    private storageService: StorageServices,
    private notificationService: NotificationServices,
    private route: Router) { 
      super(ac);
      this.notificationService.onShowMessage().subscribe(msg=>this.show(msg));//only show when orders are sync
      this.notificationService.onBusy().subscribe(busy=>this.busy=busy);
    }

  ngOnInit() {}

}
