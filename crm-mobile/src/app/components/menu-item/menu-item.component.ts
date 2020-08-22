import { Component, OnInit, Input } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-menu-item',
  templateUrl: './menu-item.component.html',
  styleUrls: ['./menu-item.component.scss'],
})
export class MenuItemComponent implements OnInit {
  @Input()
  iconName: string;
  @Input()
  name: string;
  @Input()
  subtitle: string;
  @Input()
  description: string;
  @Input()
  url: string;
  @Input()
  data: any;
  constructor(private router: Router) { }

  ngOnInit() {

  }

  goTo(){
    //send data parameter to page
    const navigationExtras: NavigationExtras = {
      state: {
        customData: this.data
      }
    }
    this.router.navigateByUrl(this.url, navigationExtras);
  }

}
