import { Component, Input, OnInit, Output, EventEmitter, forwardRef, Optional } from '@angular/core';
import { AbstractControl, ControlContainer, ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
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
  @Input()
  dateValue:any;
  @Output() dateValueChange = new EventEmitter();

  get formatedString(): string{
    if(this.dateValue){
      return this.dateValue?format(parseISO(this.dateValue), 'MMM dd yyyy'):null;
    }
      
    return null;
  };
  control:AbstractControl;
  id: string= StringUtils.getUnicKey();

  @Input()
  label: any;

  @Input()
  formControlName:string;
  
  @Output() onChange: EventEmitter<any> = new EventEmitter()

  constructor(@Optional() public controlContainer: ControlContainer) {}

  ngOnInit() {
    if(this.controlContainer && this.formControlName){
      this.control = this.controlContainer.control.get(this.formControlName);
      this.control.valueChanges.subscribe(e=>{
        this.emitDateChanged(e);
      })
    }
  }
  dateChanged(me){
    this.emitDateChanged(me.value);
    me.cancel(true); //cierra el popup
  }
  emitDateChanged(me){
    this.dateValue=me;
    this.dateValueChange.emit(this.dateValue);
    let ms=    {
      dateValue: me,
      date: new Date(this.dateValue),
      dateString: this.formatedString 
    };
    this.onChange.emit(ms);
  }
  registerOnChange(){}
  registerOnTouched(){}
  writeValue(){
    this.dateValue=this.control.value;
  }
  setDisabledState(){}
}
