import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { CacheItemEdited } from 'src/app/msg/NotificationMsg';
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
  @Input()
  cacheTitle: string;//='Seleccione lo que requiere sincronizar';
  @Input()
  cacheName: string;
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

  ngOnInit() {
    this.setColsInfo();
  }
  setColsInfo(){
    console.log('cacheItem');
    console.log(this.cacheName);
    if(!this.cacheName)
      return;
    if(this.cacheName=='pagos')
      this.items.forEach(item=>{
        item.col1= 'USD '+ item.totalPagado.toFixed(2);
        item.col2= item.tipoPago;
      });
    console.log(this.items);
  }
  editItem(slidingItem, item){
    if(!this.cacheName)
      return;
    if(!this.deleteItemPressed){//for extrange razon when press delete edit is invoked
      let cacheItemToEdit=new CacheItemEdited();
      cacheItemToEdit.cacheName=this.cacheName;
      cacheItemToEdit.cacheItem=item;
      this.notificationService.setCacheItemEdited(cacheItemToEdit);
    } 
      
    this.deleteItemPressed=false;
  }
  deleteItem(slidingItem, item){
    this.deleteItemPressed=true;
    this.presentActionSheet(slidingItem, item);
  }
  async presentActionSheet(slidingItem, item) {
    if(!this.cacheName)
      return;
    const actionSheet = await this.actionSheetController.create({
      header: 'Esta Seguro de borrar esta orden?',
      cssClass: 'my-custom-class',
      buttons: [{
        text: 'Borrar',
        role: 'destructive',
        icon: 'trash',
        handler: () => {
          slidingItem.close();
          console.log('delete');
          this.notificationService.saveItemOnCache(item,this.cacheName,true);
        }
      }, {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {
          slidingItem.close();
        }
      }]
    });
    await actionSheet.present();
  }
  syncItems(){

  }
}
