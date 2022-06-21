import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { ArrayUtils } from 'src/app/utils/arrayUtils';

@Component({
  selector: 'app-search-combo',
  templateUrl: './search-combo.component.html',
  styleUrls: ['./search-combo.component.scss'],
})
export class SearchComboComponent implements OnInit {
  @Input()
  data: any[]=[]; //el arreglo debe tener un miembro name sino da error

  @Input()
  label: string;

  @Input()
  formControlName:string;
  
  @Output() onClick: EventEmitter<any> = new EventEmitter()

  dataResp: any[]=[];
  
  constructor() { }
  
  ngOnInit() {}

  showAll(){
    console.log('all');
    this.dataResp = this.data; 
  }
  search(e){
    console.log('search');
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
  selectItem(item){
    this.dataResp=[];
    this.dataResp.push(item)
    this.onClick.emit(item);
  }
}
