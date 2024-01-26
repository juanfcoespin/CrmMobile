import { Component, OnInit } from '@angular/core';
import { MedicoServices } from 'src/app/services/medicoServices';

@Component({
  selector: 'app-visita',
  templateUrl: './visita.page.html',
  styleUrls: ['./visita.page.scss'],
})
export class VisitaPage implements OnInit {

  resp: string;

  constructor(public medicoService: MedicoServices) {
    
  }

  ngOnInit() {
  }
  getMedicos(){
    console.log('get');
    this.medicoService.getmedicos().subscribe(resp=> {
      if(resp && resp.result)
        this.resp = "Hay resultado";
    }, error=> {
      if(error && error.message)
        console.log(error);
        this.resp=error.message;
    });
  }

}
