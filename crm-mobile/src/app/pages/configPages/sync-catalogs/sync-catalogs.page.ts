import { Component, OnInit } from '@angular/core';
import { BasePage } from '../../basePage';
import { AlertController } from '@ionic/angular';
import { StorageServices } from 'src/app/services/storageService';
import { NetworkServices } from 'src/app/services/networkServices';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { CatalogServices } from 'src/app/services/catalogServices';
import { CatalogUtils } from 'src/app/utils/catalogUtils';
import { HttpClient } from '@angular/common/http';
import { StringUtils } from 'src/app/utils/stringUtils';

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
