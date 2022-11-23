import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { ArrayUtils } from 'src/app/utils/arrayUtils';

@Component({
  selector: 'app-search-combo',
  templateUrl: './search-combo.component.html',
  styleUrls: ['./search-combo.component.scss'],
})
export class SearchComboComponent implements OnInit {
  /*_searchValue:string;
  @Input()
  get searchValue(){
    return this._searchValue
  }
  set searchValue(value){
    if(value && value!=this._searchValue){
      console.log(value);
      this._searchValue=value;
      this.searchValueChange.emit(value);
    }
  }
  @Output() searchValueChange = new EventEmitter();*/
  @Input()
  data: any[]=[]; //el arreglo debe tener un miembro name sino da error

  @Input()
  label: string;

  @Input()
  formControlName:string;
  
  

  _selectedItem:any={};
  @Input()
  
  get selectedItem():any{
    return this._selectedItem;
  }
  set selectedItem(value){
    if(!value)
      return;
    if(this._selectedItem && this._selectedItem.name==value.name)
      return;
    this.selectItem(value);
  }
  @Output() selectedItemChange = new EventEmitter<any>();

  dataResp: any[]=[];
  
  constructor() { }
  selectItem(item){
    this._selectedItem=item;
    this.dataResp=[];
    this.selectedItemChange.emit(item);
  }
  
  ngOnInit() {}

  public showAll(){
    this.dataResp = this.data; 
  }
  search(e){
    if(!this.data)
      return;
    let token = e.detail.value;
    if(token && token!=''){
      this.dataResp=this.filter(token);
      this.dataResp= this.dataResp.sort((a,b)=>{ //sort by name
        if(a.name>b.name)
          return 1;
        return -1;
      });
    }else
      this.showAll();
  }
  cancel(e){
    this.showAll();
  }
  filter(token){
    let ms=[];
    token = token.toLocaleLowerCase();
    const matrixToken = token.split(' ');
    for (let item of this.data) {
      let strInToSearch=item.name;
      
      strInToSearch=strInToSearch.toLocaleLowerCase();
      if (ArrayUtils.contieneTokens(strInToSearch, matrixToken)) {
        ms.push(item);
      }
    }
    return  ms;
  }
  
  
}
