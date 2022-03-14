import { Component, Input, OnInit, Output, EventEmitter, forwardRef } from '@angular/core';
import { AbstractControl, ControlContainer, NG_VALUE_ACCESSOR } from '@angular/forms';
import { format, parseISO } from 'date-fns';


@Component({
  selector: 'app-date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DateComponent),
      multi: true
    }
  ],
})
export class DateComponent implements OnInit {
  dateValue:any;
  formatedString: string;
  control:AbstractControl;

  @Input()
  label: any;

  @Input()
  formControlName:string;
  
  @Output() onChange: EventEmitter<any> = new EventEmitter()

  constructor(private controlContainer: ControlContainer) { }

  ngOnInit() {
    if(this.controlContainer && this.formControlName){
      this.control = this.controlContainer.control.get(this.formControlName);
   }
  }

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
