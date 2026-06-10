import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { isThisSecond } from 'date-fns';
import { TouchSequence } from 'selenium-webdriver';
import { BasePage } from 'src/app/pages/basePage';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { PickingServices } from 'src/app/services/pickingServices';
import { SolicitudTrasladoServices } from 'src/app/services/solicitudTrasladoService';
import { UserServices } from 'src/app/services/userServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { PickingLoteComponent } from './picking-lote/picking-lote.component';
import { SignalRService } from 'src/app/services/signalrServices';

@Component({
  selector: 'app-procesar-picking-produccion',
  templateUrl: './procesar-picking-produccion.page.html',
  styleUrls: ['./procesar-picking-produccion.page.scss'],
})
export class ProcesarPickingProduccionPage extends BasePage implements OnInit {
  st:any={};
  cargandoLotes: boolean=false;
  borrarLogServer: boolean=false;
  transfiriendo: boolean=false;
  readyToTransfer: boolean=false;
  
  constructor(ac:AlertController, headerService: HeaderServices,
    private modalCtrl: ModalController,
    private userService: UserServices,
    private bodegaService: BodegaServices,
    private stService:SolicitudTrasladoServices,
    
  ) {
    super(ac);
    headerService.onPageChanged().subscribe(title=>{
      if(title=='/tabs/procesarPickingProduccion'){
        this.st= ObjectUtils.getObjectCopy(SolicitudTrasladoServices.currentST);
        this.cargarLotes();
        this.borrarLogServer=true;
      }
    });
  }
  ngOnInit() {}
  setClientId(clientId, c){
    c.clientId=clientId;
    //console.log(c);
  }
  cargarLotes(){
    if(this.st.Id){
      this.cargandoLotes=true;
      this.stService.getComponetesConLotesById(this.st.Id).subscribe(componentes=>{
        console.log(componentes);
        this.cargandoLotes=false;
         //haya o no lotes se los carga (despues de ejecutar la transferencia total o parcial para ve lo que falta)
         this.st.Componentes=componentes;
        
      }, error=>{
          if(error){
            console.log(error);
            this.show(error.message);
          }
          this.cargandoLotes=false;
        }
      );
    }
  }
  async transferir(componente) {
    PickingServices.currentComponent=componente;
    const modal = await this.modalCtrl.create({
      component: PickingLoteComponent,
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === 'confirm') {
      componente=data;
      this.isReadyToTransfer();
    }
    if (role === 'cancel') {
      //se encera la data del modal
      componente.ubicacionesSeleccionadas=[];
      componente.cantidadEnviada=0.0;
    }
  }
  isReadyToTransfer(){
    this.readyToTransfer=true;
    this.st.Componentes.forEach(c => {
      if(!c.cantidadEnviada)
        this.readyToTransfer=false;
    });
  }
  valid(){
    //valido que al menos un lote de componente tenga una cantiad enviada
    var componentesConCantEnviadas=[];
    this.st.Componentes.forEach(c=>{
      if(c.cantidadEnviada>0){
        if(!componentesConCantEnviadas.includes(c.CodArticulo))
          componentesConCantEnviadas.push(c.CodArticulo);
      }
    });
    
    if(componentesConCantEnviadas.length==0){
      this.show("Debe hacer el picking de al menos un componente!!");
      return false;
    }
    //valido que al menos se cierre una linea del pedido
    //que del componente se envíen al menos las cantidades reservadas de todos sus lotes
        
    for(let codComponente of componentesConCantEnviadas){
      let componentes=this.st.Componentes.filter(p=>p.CodArticulo==codComponente);
      /*for(let c of componentes){
        let cantEnPsj=this.getCantEnPsj(c);
        if(!c.cantidadEnviada || c.cantidadEnviada+cantEnPsj<c.CantidadReservada){
          this.show("Está incompleto el picking del componente ("+c.Articulo+"). falta hacer el picking del lote: "+c.Lote)
          return false
        }
      }*/
    }
    return true;
  }
  getCantEnPsj(c){
    let ms=0
    console.log(c);
    if(c.Ubicaciones && c.Ubicaciones.length>0){
      c.Ubicaciones.forEach(u => {
        if(u && u.Ubicacion=='MAT1-PSJ1')
          ms+=u.Cantidad;
      });
    }
    return ms;
  }
  
  traducirParaBackend(me) {
    var ms:any={};
    ms.Id=me.Id;
    ms.NumOF=me.NumOF;
    ms.NumST=me.NumST;
    ms.Responsable=me.Responsable;
    ms.BodegaOrigen=me.BodegaOrigen; //Mat 
    ms.BodegaDestino=me.Componentes[0].BodegaDestino;//psj
    ms.BodegaProd=me.BodegaDestino; //prod
    ms.Componentes=[];
    me.Componentes.forEach(c=>{
      if(c.ubicacionesSeleccionadas && c.ubicacionesSeleccionadas.length>0){// Solo los componentes con picking realizado
        var componente=ms.Componentes.find(p=>p.CodArticulo==c.CodArticulo);
        if(!componente){ //se genera un componente y n lotes en el mensaje original se repite el componente por cada lote
          ms.Componentes.push({
            BodegaOrigen: c.BodegaOrigen,
            BodegaDestino: c.BodegaDestino,
            CodArticulo: c.CodArticulo,
            LineNum: c.LineNum,
            CantidadRequerida: c.Cantidad,
            CantidadEnviada: 0, //se va sumando cada que se añade un lote
            Lotes: [],
            ClientId: c.clientId
          });
        }
        ms.Componentes.forEach(msc=>{
          if(msc.CodArticulo==c.CodArticulo){
            var lote={
              Lote: c.Lote,
              CantidadReservada: c.CantidadReservada,
              CantidadEnviada: c.cantidadEnviada,
              Ubicaciones:[]
            }
            c.ubicacionesSeleccionadas.forEach(u=>{
              lote.Ubicaciones.push({
                Ubicacion: u.ubicacion,
                Cantidad: u.cantidad
              });
            });
            msc.CantidadEnviada+=lote.CantidadEnviada;
            msc.Lotes.push(lote);  
          }
        });
      }
    });
    return ms;
  }
  /*onLogClear(){
    this.borrarLogServer=false;
  }*/
  transferirTodo(){
    this.borrarLogServer=true;
    this.st.Responsable=this.userService.currentUser.Nombre;
    if(!this.valid())
      return;
    console.log(this.st);
    var newST=this.traducirParaBackend(this.st);
    if(UserServices.bodegaPorDefectoMAT()!='ok'){
      this.show(UserServices.bodegaPorDefectoMAT());
      return;
    }
    newST.CodBodegaMat=UserServices.codBodegaPorDefecto;
    console.log(newST);
    this.transfiriendo=true;
    this.bodegaService.transferirFromST(newST).subscribe(me=>{
      this.transfiriendo=false;
      if(me){ 
        let msg='';
        if(me.Error){
          msg="Error: "+me.Error;
          this.show(msg);
          this.userService.log(msg);
        }else{
          this.readyToTransfer=false;
          this.stService.setTransferirComponentesCompleated(); //actualiza las ofs pendientes de picking
          msg="Transferencia Exitosa ver en SAP registro TS Num: "+me.DocNum;
          this.show(msg);
          this.userService.log(msg);
          this.cargarLotes();
        }
      }else{
        this.show("ups... algo salió mal");
      }
    },error=>{
      this.transfiriendo=false;
      this.show(error.message);
    });
  }
}


