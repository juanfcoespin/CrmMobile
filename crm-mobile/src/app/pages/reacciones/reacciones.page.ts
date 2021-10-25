/*import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { BasePage } from '../basePage';*/

import { Component, OnInit } from '@angular/core';
import { NetworkServices } from 'src/app/services/networkServices';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigUtils } from 'src/app/utils/configUtils';
import { HttpClient } from '@angular/common/http';
import { StorageServices } from 'src/app/services/storageService';
import { Router } from '@angular/router';
import { VendorServices } from 'src/app/services/vendorServices';
import { CatalogServices } from 'src/app/services/catalogServices';

@Component({
  selector: 'app-reacciones',
  templateUrl: './reacciones.page.html',
  styleUrls: ['./reacciones.page.scss'],
})
export class ReaccionesPage  implements OnInit {
  frmReacciones: FormGroup;
  //ac:AlertController, 
  constructor(private fb: FormBuilder) { 
    //super(ac);
    this.frmReacciones = this.fb.group({
      nombres: [null, Validators.required],
      apellidos: [null, Validators.required]
    });
  }

  //extends BasePage
  ngOnInit() {
  }

}
