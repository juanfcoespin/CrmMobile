import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { SignalRService } from 'src/app/services/signalrServices';

@Component({
  selector: 'app-server-notification',
  templateUrl: './server-notification.component.html',
  styleUrls: ['./server-notification.component.scss'],
})
export class ServerNotificationComponent implements OnInit {
  
  @ViewChild('tbodyElement') tbodyElement!: ElementRef<HTMLTableSectionElement>;
  serverMessages: any[]=[];
 
  @Input()
  set clear(me: boolean) {
    if (me) {
      this.encerar();
    }
  }

  constructor(private signalRService: SignalRService) { 
    signalRService.startConnection();
    signalRService.listenForMessages(me=>{
      this.serverMessages.push(me);
      this.moverScrollAlFinal();
    });

  }
  encerar(){
    this.serverMessages=[];
  }
  moverScrollAlFinal(){
    if (this.tbodyElement) {
      const tbody = this.tbodyElement.nativeElement;
      setTimeout(() => {
        tbody.scrollTo({ top: tbody.scrollHeight, behavior: 'smooth' });
      },100);
    }
  }
  ngOnInit() {}

}
