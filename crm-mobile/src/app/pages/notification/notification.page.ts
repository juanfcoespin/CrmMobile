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
  online: boolean=false;
  syncText: string="Sincronizar";
  busy:boolean=false;
  constructor(public ac: AlertController, private orderService: OrderServices, networkService: NetworkServices) {
    super(ac);
    networkService.onNetworkChange().subscribe(online=>this.online=online);
  }
  ngOnInit() {
    this.orderService.prepareOrdersToSync();
  }
  syncOrders(){
    if(!this.online){
      this.show('Necesita estar conectado a internet para enviar los pedidos!!');
      return;
    }
    let call=this.orderService.onOrdersSync().subscribe(error=>{
      call.unsubscribe();
      this.busy=false;
      this.syncText='Sincronizar';
      if(!error){
        this.show("Se han sincronizado los pedidos con el servidor")
        this.clearOrders();
      }else{
        this.show(error, 'Error');
      }
        
    });
    this.busy=true;
    this.syncText='Sincronizando...'
    this.orderService.syncOrders();
  }
  clearOrders(){
    this.orderService.orders=[];
  }
}
