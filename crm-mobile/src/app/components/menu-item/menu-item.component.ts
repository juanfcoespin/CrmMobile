import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';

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
  constructor(private router: Router) { }

  ngOnInit() {}

  goTo(){
    this.router.navigateByUrl(this.url);
  }

}
