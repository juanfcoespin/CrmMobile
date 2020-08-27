import { Component, OnInit } from '@angular/core';
import { OrderServices } from 'src/app/services/orderServices';
import { StorageServices } from 'src/app/services/storageService';
import { HeaderServices } from 'src/app/services/headerServices';
import { NetworkServices } from 'src/app/services/networkServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.page.html',
  styleUrls: ['./notification.page.scss'],
})
export class NotificationPage extends BasePage implements OnInit {
  // loadingText: string;
  showOrdersToSync: boolean=false;
  online: boolean=false;
  syncText: string="Sincronizar";
  busy:boolean=false;
  constructor(public ac: AlertController, private orderService: OrderServices, networkService: NetworkServices) {
    super(ac);
    this.orderService.onOrdersToSyncArrived().subscribe(orders=>{
      this.showOrdersToSync=orders && orders.length>0;
    });
    networkService.onNetworkChange().subscribe(online=>this.online=online);
    this.orderService.prepareOrdersToSync();
  }
  ngOnInit() {
  }
  syncOrders(){
    if(!this.online){
      this.show('Necesita estar conectado a internet para enviar los pedidos!!');
      return;
    }
    this.busy=true;
    this.syncText='Sincronizando...'
    this.orderService.syncOrders();
    let call=this.orderService.onOrdersSync().subscribe(()=>{
      call.unsubscribe();
      this.busy=false;
      this.syncText='Sincronizar';
      this.show("Se han sincronizado los pedidos con el servidor")
    });
  }
}
