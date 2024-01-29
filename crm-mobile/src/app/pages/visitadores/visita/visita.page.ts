import { Component, OnInit } from '@angular/core';
import { MedicoServices } from 'src/app/services/medicoServices';

@Component({
  selector: 'app-visita',
  templateUrl: './visita.page.html',
  styleUrls: ['./visita.page.scss'],
})
export class VisitaPage implements OnInit {

  medicos=[]

  constructor(public medicoService: MedicoServices) {
    
  }

  ngOnInit() {
  }
  getMedicos(){
    console.log('inicio llamada');
    this.medicoService.getmedicos().subscribe(resp=> {
      if(resp && resp.result){
        resp.result.forEach(item => {
          this.medicos.push(item.name);
        });
      }
    }, error=> {
      if(error && error.message)
        console.log(error);
    });
  }

}
