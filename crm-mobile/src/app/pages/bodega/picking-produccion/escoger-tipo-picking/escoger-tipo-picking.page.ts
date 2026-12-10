import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-escoger-tipo-picking',
  templateUrl: './escoger-tipo-picking.page.html',
  styleUrls: ['./escoger-tipo-picking.page.scss'],
})
export class EscogerTipoPickingPage implements OnInit {

  constructor(private route: Router) {}

  ngOnInit() {}

  irAPickingOF() {
    this.route.navigateByUrl('tabs/pickingProduccion');
  }

  irAPickingCampania() {
    this.route.navigateByUrl('tabs/pickingCampania');
  }
}
