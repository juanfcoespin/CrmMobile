import { Component, Input, OnInit, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { IonSearchbar } from '@ionic/angular';
import { ArrayUtils } from 'src/app/utils/arrayUtils';

@Component({
  selector: 'app-search-combo',
  templateUrl: './search-combo.component.html',
  styleUrls: ['./search-combo.component.scss'],
})
export class SearchComboComponent implements OnInit {
  token:string;
  selectedItemString: string;
  
  //el arreglo debe tener un miembro name sino da error
  _data: any[]=[]
  @Input()
  get data(): any[]{
    return this._data;
  }
  set data(value){
    console.log(value);
    this.dataResp=[];
    this._data=value;
  } 
  
  @Input()
  showLabel:boolean=true;

  @Input()
  showSearchBar:boolean=false;
  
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
    if(!value){
      this.encerarComponente();
      return;
    }
    if(value && value.name){
      if(this._selectedItem && this._selectedItem.name==value.name)
        return;
      this.selectedItemString=value.name;
      //console.log(this.selectedItemString);
    }
      
    this.selectItem(value);
  }
  @Output() selectedItemChange = new EventEmitter<any>();
  @Output() onCancel = new EventEmitter<any>();

  dataResp: any[]=[];

  @ViewChild('searchbar', { static: false }) searchbar: IonSearchbar;
  clickMostrarTodos: boolean;
   
  constructor() { }
  
  selectItem(item){
    //console.log(item);
    this._selectedItem=item;
    if(item)
      this.selectedItemString=item.name;
    this.dataResp=[];
    this.selectedItemChange.emit(item);
  }
  borrarSeleccionado(){
    this.encerarComponente();
    this.selectItem(null);
    this.cancel(null);
  }
  encerarComponente(){
    this.selectedItemString=null;
    if(this.searchbar)
      this.searchbar.value=null;
  }
  
  ngOnInit() {}
  
  mostrarTodos(){
    if(this.clickMostrarTodos && this.dataResp && this.dataResp.length>0){ //para que se quite la data al dar otra vez click en el searchbar
      this.dataResp=[];
      this.clickMostrarTodos=false;
      return;
    }
    this.clickMostrarTodos=true;
    if(!this.token){
      //cuando hay muchos registros, toma los primeros 200 para que la app no se cuelgue
      this.dataResp=this.data.slice(0,200);
    }else{
      this.searchByToken(this.token,this.data);
    }
    
  }
  
  search(e){
    this.token = e.detail.value;
    if(!this.data)
      return;
    if(this.token && this.token!='')
      this.searchByToken(this.token, this.data);
    else
     this.dataResp=[];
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
    //this.encerarComponente();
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
