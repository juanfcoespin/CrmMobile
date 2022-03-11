import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { format, parseISO } from 'date-fns';


@Component({
  selector: 'app-date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.scss'],
})
export class DateComponent implements OnInit {
  dateValue:any;
  formatedString: string;

  @Input()
  label: any;

  @Output() onChange: EventEmitter<any> = new EventEmitter()

  constructor() { }

  ngOnInit() {}

  dateChanged(me){
    this.dateValue=me;
    this.formatedString = format(parseISO(me), 'MMM dd yyyy');
    
    this.onChange.emit(
      {
        date: this.dateValue,
        dateString: this.formatedString 
      });
  }
  
}
