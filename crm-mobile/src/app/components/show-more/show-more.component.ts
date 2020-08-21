import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-show-more',
  templateUrl: './show-more.component.html',
  styleUrls: ['./show-more.component.scss'],
})
export class ShowMoreComponent implements OnInit {

  private _readMore=false;
  @Input()
  get readMore(){
    return this._readMore;
  }
  @Output() readMoreChange = new EventEmitter();
  set readMore(value){
    this._readMore=value;
    this.readMoreChange.emit(this._readMore);
  }

  constructor() { 
    this._readMore=false;
  }

  ngOnInit() {}
  
  showDetail(){
    this.readMore= !this.readMore;
  }

}
