import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-show-more',
  templateUrl: './show-more.component.html',
  styleUrls: ['./show-more.component.scss'],
})
export class ShowMoreComponent implements OnInit {

  private _readMore:boolean;
  @Input()
  get readMore():boolean{
    return this._readMore;
  }
  @Output('readMore') readMoreEventChange = new EventEmitter<boolean>();
  set readMore(value){
    this._readMore=value;
    this.readMoreEventChange.emit(this._readMore);
  }

  constructor() { 
    this._readMore=false;
  }

  ngOnInit() {}
  
  showDetail(){
    this.readMore= !this.readMore;
  }

}
