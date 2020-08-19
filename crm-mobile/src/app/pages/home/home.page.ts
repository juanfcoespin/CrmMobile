import { Component, OnInit } from '@angular/core';
import { BasePage } from '../basePage';
import { AlertController } from '@ionic/angular';
import { NetworkServices } from 'src/app/services/networkServices';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage  implements OnInit {

  constructor() { 
    
  }

  ngOnInit() {
  }

}
