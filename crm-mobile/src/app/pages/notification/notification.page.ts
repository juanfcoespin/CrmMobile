import { Component, OnInit } from '@angular/core';
import { NotificationServices } from 'src/app/services/notificationServices';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
 
  constructor(public notificationService: NotificationServices) {}
  ngOnInit() {
    console.log('orders');
    console.log(this.notificationService.orders);
    console.log('pagos');
    console.log(this.notificationService.pagos);
  }

}
