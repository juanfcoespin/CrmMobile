import { Component, Input, OnInit, Output, EventEmitter, forwardRef, Optional, ViewChild, Injectable } from '@angular/core';
import { AbstractControl, ControlContainer, ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IonDatetime } from '@ionic/angular';
import { format, parseISO } from 'date-fns';
import { AppModule } from 'src/app/app.module';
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

  maxDate: string;

  get formatedString(): string{
    if(this.dateValue){
      return this.dateValue?format(parseISO(this.dateValue), 'yyyy-MM-dd'):null;
    }
      
    return null;
  };
  control:AbstractControl;
  id: string= StringUtils.getUnicKey();

  @Input()
  label: any;

  @Input()
  formControlName:any;
  
  @Output() onChange: EventEmitter<any> = new EventEmitter()

  constructor(@Optional() public controlContainer: ControlContainer) {
    this.setMaxDate();
  }
  setMaxDate(){
    const year=new Date().getFullYear()+10; //5 años mas del año actual
    const month= StringUtils.getTwoDigitNumber(new Date().getMonth()+1);
    const day=StringUtils.getTwoDigitNumber(new Date().getDate());
    this.maxDate= year+'-'+month+'-'+day;
  }

  ngOnInit() {
    if(this.controlContainer && this.formControlName){
      this.control = this.controlContainer.control.get(this.formControlName);
      if(this.control){
        this.control.valueChanges.subscribe(e=>{
          this.emitDateChanged(e);
        })
      }
    }
  }
  dateChanged(me){
    if(this.control)
      this.control.setValue(me.value);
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
    if(this.control)
      this.dateValue=this.control.value;
  }
  setDisabledState(){}
}
