import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-client-info',
  templateUrl: './client-info.component.html',
  styleUrls: ['./client-info.component.scss'],
})
export class ClientInfoComponent implements OnInit {
  @Input()
  client: any;
  constructor() { }

  ngOnInit() {}

}
