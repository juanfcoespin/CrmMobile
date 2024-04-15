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
  colorText:string;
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
    this.colorText='white';
    if(this.avance<=25){
      this.color='red';
      return;
    }
    if(this.avance<=40){
      this.color='orange';
      return;
    }
    if(this.avance<=75){
      this.color='yellow';
      this.colorText='black';
      return;
    }  
    this.color='green';
  }
}
