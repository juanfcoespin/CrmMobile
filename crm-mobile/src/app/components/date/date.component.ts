import { Component, Input, OnInit, Output, EventEmitter, forwardRef } from '@angular/core';
import { AbstractControl, ControlContainer, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { format, parseISO } from 'date-fns';
import { StringUtils } from 'src/app/utils/stringUtils';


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
export class DateComponent implements OnInit, ControlValueAccessor {
  dateValue:any;
  formatedString: string;
  control:AbstractControl;
  id: string= StringUtils.getUnicKey();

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
    this.dateValue=me.value;
    this.setStringValue(this.dateValue);
    
    this.onChange.emit(
      {
        date: new Date(this.dateValue),
        dateString: this.formatedString 
      });
    me.cancel(true);
  }
  setStringValue(value){
    this.formatedString = value?format(parseISO(value), 'MMM dd yyyy'):null;
  }
  registerOnChange(){
    //console.log(this.control.value);
  }

  registerOnTouched(){
    //console.log(this.control.value);
  }
  writeValue(){
    this.setStringValue(this.control.value);
  }
  setDisabledState(){
    //console.log(this.control.value);
  }
 
}
