import { Component, ElementRef, Input, OnInit, Output, ViewChild, EventEmitter } from '@angular/core';
import { SignalRService } from 'src/app/services/signalrServices';

export enum eMessageType{
  Info,
  Success,
  Warning,
  Error
}
@Component({
  selector: 'app-server-notification',
  templateUrl: './server-notification.component.html',
  styleUrls: ['./server-notification.component.scss'],
})
export class ServerNotificationComponent implements OnInit {
  mostrarDetalle:boolean=false;
  
  @ViewChild('tbodyElement') tbodyElement!: ElementRef<HTMLTableSectionElement>;
  serverMessages: any[]=[];
 
  @Input()
  set clear(me: boolean) {
    if (me) {
      this.encerar();
    }
  }
  @Output() onClientIdSetted = new EventEmitter<any>();
  
  
  constructor(private signalRService: SignalRService) {
    signalRService.startConnection();
    signalRService.listenForMessages(me=>{
      this.serverMessages.push(me);
      this.moverScrollAlFinal();
    });
  }
  @Output() onClear = new EventEmitter<any>();
  closeModal(){
    this.mostrarDetalle=false;
  }
  verDetalle(){
    this.mostrarDetalle=true;
  }
  encerar(){
    this.serverMessages=[];
    this.onClear.emit();
  }
  moverScrollAlFinal(){
    if (this.tbodyElement) {
      const tbody = this.tbodyElement.nativeElement;
      setTimeout(() => {
        tbody.scrollTo({ top: tbody.scrollHeight, behavior: 'smooth' });
      },100);
    }
  }
  ngOnInit() {
    this.onClientIdSetted.emit(this.signalRService.clientId); 
  }
  
  getRowClass(tipo) {
    var eTipo = tipo as eMessageType;
    switch (eTipo) {
      case eMessageType.Success:
        return 'green-row';
      case eMessageType.Error:
        return 'red-row';
      case eMessageType.Warning:
        return 'yellow-row';
      default:
        return '';
    }
  }
}
