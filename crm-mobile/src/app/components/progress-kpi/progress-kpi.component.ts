import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-progress-kpi',
  templateUrl: './progress-kpi.component.html',
  styleUrls: ['./progress-kpi.component.scss'],
})
export class ProgressKpiComponent implements OnInit {
  @Input()
  label:number;
  
  @Input()
  icon:string;

  @Input()
  meta:number;

  @Input()
  valor:number;

  avance:number;
  color:string;
  color2:string;
  constructor() {
    
  }

  ngOnInit() {
    this.setAvance();
  }
  setAvance(){
    if(this.meta && this.valor){
      if(parseFloat(this.valor.toString()) > parseFloat(this.meta.toString())){
        this.avance=100;
      }else{
        this.avance=(100*this.valor)/this.meta;
      }
      this.setColor();
    }
  }
  setColor(){
    if(this.avance<=25){
      this.color='red';
      this.color2='pink';
      return;
    }
    if(this.avance<=40){
      this.color='#f99f46'; //tomate
      this.color2='#48363f';
      return;
    }
    if(this.avance<=75){
      this.color='#fbce64'; //amarillo
      this.color2='#554e48';
      return;
    }  
    this.color='#7ad67d'; //verde
    this.color2='#294c4f';
  }
}
