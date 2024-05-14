import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { ArrayUtils } from 'src/app/utils/arrayUtils';

@Component({
  selector: 'app-search-combo',
  templateUrl: './search-combo.component.html',
  styleUrls: ['./search-combo.component.scss'],
})
export class SearchComboComponent implements OnInit {
  token:string;
  selectedItemString: string
  @Input()
  data: any[]=[]; //el arreglo debe tener un miembro name sino da error
  
  @Input()
  showLabel:boolean=true;
  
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
    this.selectedItemString=value.name;
    this.selectItem(value);
  }
  @Output() selectedItemChange = new EventEmitter<any>();
  @Output() onCancel = new EventEmitter<any>();

  dataResp: any[]=[];
  
  constructor() { }
  selectItem(item){
    this._selectedItem=item;
    this.dataResp=[];
    this.selectedItemChange.emit(item);
    this.cancel(null);
  }
  
  ngOnInit() {}
  
  mostrarTodos(){
    let data =[];
    if(this.data.length>10)
      data = this.data.slice(0, 10); //toma los 10 primeros registros para mostrar
    else
      data=this.data;
    if(this.token) //si tiene texto en el searchbar al click muestra denuevo la búsqueda
      this.searchByToken(this.token, this.data);
    else
      this.searchByToken(' ', data);
  }
  
  search(e){
    this.token = e.detail.value;
    if(!this.data)
      return;
    this.searchByToken(this.token, this.data);
  }
  searchByToken(token, data){
    if(token && token!=''){
      this.dataResp=this.filter(token, data);
      this.dataResp= this.dataResp.sort((a,b)=>{ //sort by name
        if(a.name>b.name)
          return 1;
        return -1;
      });
    }
  }
  cancel(e){
    this._selectedItem={};
    this.dataResp=[];
    this.onCancel.emit();
  }
  filter(token, data){
    let ms=[];
    token = token.toLocaleLowerCase();
    const matrixToken = token.split(' ');
    for (let item of data) {
      let strInToSearch=item.name;
      
      strInToSearch=strInToSearch.toLocaleLowerCase();
      if (ArrayUtils.contieneTokens(strInToSearch, matrixToken)) {
        ms.push(item);
      }
    }
    return  ms;
  }
  
  
}
