import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController } from '@ionic/angular';
import { CacheItemEdited } from 'src/app/msg/NotificationMsg';
import { BasePage } from 'src/app/pages/basePage';
import { CatalogServices } from 'src/app/services/catalogServices';
import { NotificationServices } from 'src/app/services/notificationServices';
import { PagoServices } from 'src/app/services/pagoServices';
import { StorageServices } from 'src/app/services/storageService';
import { StringUtils } from 'src/app/utils/stringUtils';

@Component({
  selector: 'app-cache-items',
  templateUrl: './cache-items.component.html',
  styleUrls: ['./cache-items.component.scss'],
})
export class CacheItemsComponent extends BasePage implements OnInit {
  idControl: string;
  busy:boolean=false;
  @Input()
  items: any[]=[];
  @Input()
  cacheTitle: string;//='Seleccione lo que requiere sincronizar';
  @Input()
  cacheName: string;
  deleteItemPressed:boolean=false;
  constructor(public ac: AlertController, 
    public pagoServices: PagoServices,
    public actionSheetController: ActionSheetController,
    private catalogService: CatalogServices,
    private storageService: StorageServices,
    private notificationService: NotificationServices,
    private route: Router) { 
      super(ac);
      this.idControl= StringUtils.getUnicKey();
      this.notificationService.onShowMessage().subscribe(me=>{
        //por que hay varias instancias del control en la página de notificaciones
        //si no se hace este control aparecen tantos mensajes como número de instancias
        if(me.idControl==this.idControl)
          this.show(me.msg);
      });//only show when orders are sync
      this.notificationService.onBusy().subscribe(busy=>this.busy=busy);
    }

  ngOnInit() {}
  
  imprimir(slidingItem, item){
    slidingItem.close();
    console.log(item);   
    this.route.navigateByUrl('tabs/printPago').then(()=>{
      console.log(item);
      this.pagoServices.printRecibo(item);
    }); 
  }
  editItem(slidingItem, item){
    slidingItem.close();
    if(!this.cacheName)
      return;
    if(!this.deleteItemPressed){//for extrange razon when press delete, edit is invoked
      let cacheItemToEdit=new CacheItemEdited();
      cacheItemToEdit.cacheName=this.cacheName;
      cacheItemToEdit.cacheItem=item;
      console.log(item);
      this.notificationService.editCacheItem(cacheItemToEdit);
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
      header: 'Esta Seguro de borrar?',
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
  selectAll(me){
    var checked=me.detail.checked;
    this.items.forEach(item => {
      item.toSync=checked;
    });
  }
  syncItems(){
    const itemsToSync=this.items.filter(o=>o.toSync);
        if(!itemsToSync || itemsToSync.length===0){
            this.show('Debe seleccionar al menos un item para sincronizar!!');
            return;
        }
    console.log(itemsToSync);
    this.catalogService.onCacheCatalogUpdated().subscribe(catalogName=>{
      if(catalogName=='cartera')
        this.show('Se actulaizó la cartera desde la bdd!!');
    });
    this.notificationService.onItemCacheSavedOnBdd().subscribe(cacheName=>{
      if(this.cacheName=='pagos'){ //se actualiza la cartera
        this.catalogService.syncCatalog('cartera', ['cartera']);
      }
    });
    this.notificationService.syncItems(itemsToSync, this.cacheName, this.idControl);
    
  }
}
