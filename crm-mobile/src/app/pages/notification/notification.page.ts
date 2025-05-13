import { Component, OnInit } from '@angular/core';
import { HeaderServices } from 'src/app/services/headerServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage implements OnInit {
  borrarLogServer:boolean=false;
  constructor(public notificationService: NotificationServices, headerService:HeaderServices) {
    headerService.onPageChanged().subscribe(page=>{
      //cada que cambia de página encera los logs del servidor
      this.borrarLogServer=true;
    });

  }
  ngOnInit() {
    //console.log(this.notificationService.pagos);
  }
  setClientId(clientId){
    this.borrarLogServer=false;
    console.log(clientId);
    if(this.notificationService.pagos && this.notificationService.pagos.length>0)
      this.notificationService.pagos[0].ClientId=clientId
  }
  onLogClear(e){
    this.borrarLogServer=false;
  }
}
