import { Component, OnInit, Input, NgModule } from '@angular/core';
import { ShowMoreComponent } from '../show-more/show-more.component';

@Component({
  selector: 'app-client-info',
  templateUrl: './client-info.component.html',
  styleUrls: ['./client-info.component.scss'],
})
@NgModule({
  declarations: [ShowMoreComponent]
})
export class ClientInfoComponent implements OnInit {
  @Input()
  client: any;

  @Input()
  showDetailInfo: boolean;
  constructor() { }

  ngOnInit() {}
  showDetail(){
    this.showDetailInfo= !this.showDetailInfo;
  }
  

}
