import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { eActionPages } from 'src/app/msg/pageMsg';
import { CarteraServices } from 'src/app/services/carteraServices';
import { ClientServices } from 'src/app/services/clientServices';
import { TabServices } from 'src/app/services/tabServices';

@Component({
  selector: 'app-item-cartera-total',
  templateUrl: './item-cartera-total.component.html',
  styleUrls: ['./item-cartera-total.component.scss'],
})
export class ItemCarteraTotalComponent implements OnInit {

  @Input()
  title: string;

  @Input()
  cartera: any[]=[];
  
  show: boolean;
  pageStart = 0;
  records=10;

  constructor(
    private clientService: ClientServices,
    private tabService: TabServices,
    private route: Router
    ) { }

  ngOnInit() {}
  showCartera(){
    this.show=!this.show;
  }
  transform(value){
    return CarteraServices.transform(value);
  }
  view(slidingItem, item){
    slidingItem.close();
    this.clientService.selectClientById(item.clientRuc);
    this.route.navigateByUrl('tabs/cartera');
    this.tabService.setCurrentPage(eActionPages.viewCarteraFromTotal);
  }
  next() {
    this.pageStart += this.records;
  }

  prev() {
    this.pageStart -= this.records;
  }
}
