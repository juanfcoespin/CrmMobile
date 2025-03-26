import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { StringUtils } from '../utils/stringUtils';
import { ConfigUtils } from '../utils/configUtils';


@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  private hubConnection: signalR.HubConnection;
  public static clientId:string;
  constructor() {
    SignalRService.clientId=StringUtils.getUnicKey(); 
    let url=ConfigUtils.getStrConfValue("urlSignalR");
    url+='/notificationHub?userId='+SignalRService.clientId;
    console.log(SignalRService.clientId);

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(url)
      .build();
  }

  startConnection() {
    this.hubConnection
      .start()
      .then(() => console.log('Conexión SignalR iniciada'))
      .catch(err => {
        if(err && err.message && err.message.includes("is not in the 'Disconnected' state"))
          console.log('Previamente ya se ha establecido la conexión a signalR con el clienID:'+SignalRService.clientId);
        else
          console.error('Error en conexión SignalR:', err)
      });
  }

  listenForMessages(callback: (me: any) => void) {
    this.hubConnection.on('ReceiveMessage', callback);
  }
}
