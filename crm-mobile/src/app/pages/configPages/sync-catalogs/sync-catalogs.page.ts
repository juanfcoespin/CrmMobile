import { Component, OnInit } from '@angular/core';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-sync-catalogs',
  templateUrl: './sync-catalogs.page.html',
  styleUrls: ['./sync-catalogs.page.scss'],
})
export class SyncCatalogsPage extends BasePage implements OnInit {
  
  constructor(ac: AlertController, public catalogService: CatalogServices) { 
    super(ac);
  }
  ngOnInit() {}
  syncCatalog(catalogName){
    this.catalogService.syncCatalog(catalogName);
  }
  
}
