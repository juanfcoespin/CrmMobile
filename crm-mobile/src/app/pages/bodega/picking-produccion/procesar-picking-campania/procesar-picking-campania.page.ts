import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { BasePage } from 'src/app/pages/basePage';
import { BodegaServices } from 'src/app/services/bodegaServices';
import { HeaderServices } from 'src/app/services/headerServices';
import { PickingServices } from 'src/app/services/pickingServices';
import { SolicitudTrasladoServices } from 'src/app/services/solicitudTrasladoService';
import { UserServices } from 'src/app/services/userServices';
import { ObjectUtils } from 'src/app/utils/objectUtils';
import { PickingLoteComponent } from '../procesar-picking-produccion/picking-lote/picking-lote.component';

@Component({
  selector: 'app-procesar-picking-campania',
  templateUrl: './procesar-picking-campania.page.html',
  styleUrls: ['./procesar-picking-campania.page.scss'],
})
export class ProcesarPickingCampaniaPage extends BasePage implements OnInit {
  campania: any = {};
  ofs: any[] = [];
  componentes: any[] = [];
  cargandoLotes: boolean = false;
  borrarLogServer: boolean = false;
  transfiriendo: boolean = false;
  readyToTransfer: boolean = false;

  constructor(
    ac: AlertController,
    private headerService: HeaderServices,
    private modalCtrl: ModalController,
    private userService: UserServices,
    private bodegaService: BodegaServices,
    private stService: SolicitudTrasladoServices
  ) {
    super(ac);
    this.headerService.onPageChanged().subscribe(title => {
      if (title === '/tabs/procesarPickingCampania') {
        this.cargarDatosCampania();
      }
    });
  }

  ngOnInit() {
    this.cargarDatosCampania();
  }

  ionViewWillEnter() {
    this.cargarDatosCampania();
  }

  private cargarDatosCampania() {
    this.campania = PickingServices.currentCampania
      ? ObjectUtils.getObjectCopy(PickingServices.currentCampania)
      : {};
    this.ofs = Array.isArray(PickingServices.currentCampaniaOfs)
      ? ObjectUtils.getObjectCopy(PickingServices.currentCampaniaOfs)
      : [];
    this.borrarLogServer = true;
    this.readyToTransfer = false;
    this.cargarLotes();
  }

  setClientId(clientId, c) {
    c.clientId = clientId;
  }

  getResumenOfs(): string {
    return this.ofs.map(o => o.NRO_OF).filter(Boolean).join(', ');
  }

  /**
   * Carga los componentes/insumos con lotes disponibles para la campaña seleccionada.
   */
  cargarLotes() {
    if (!this.campania || !this.campania.ID || this.cargandoLotes) {
      return;
    }
    this.cargandoLotes = true;
    this.stService.GetComponetesConLotesByCampania(this.campania.ID).subscribe(
      componentes => {
        this.cargandoLotes = false;
        if (componentes && componentes.error) {
          this.show(componentes.error);
          this.componentes = [];
          this.actualizarEstadoTransferencia();
          return;
        }
        this.componentes = Array.isArray(componentes) ? componentes : [];
        this.actualizarEstadoTransferencia();
      },
      error => {
        if (error) {
          console.log(error);
          this.show(error.message);
        }
        this.cargandoLotes = false;
      }
    );
  }

  /**
   * Reutiliza el modal de selección de bultos (PickingLoteComponent) usado en el picking por OF.
   */
  async transferir(componente) {
    PickingServices.currentComponent = componente;
    const modal = await this.modalCtrl.create({
      component: PickingLoteComponent,
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === 'confirm' && data) {
      Object.assign(componente, data);
      this.actualizarEstadoTransferencia();
    }
    if (role === 'cancel') {
      componente.ubicacionesSeleccionadas = [];
      componente.cantidadEnviada = 0.0;
      this.actualizarEstadoTransferencia();
    }
  }

  getTotalSeleccionadoComponente(codArticulo: string): number {
    return this.componentes
      .filter(p => p.CodArticulo === codArticulo)
      .reduce((sum, item) => sum + (Number(item.cantidadEnviada) || 0), 0);
  }

  cumpleCantidadRequeridaPorCodigo(codArticulo: string): boolean {
    const filas = this.componentes.filter(p => p.CodArticulo === codArticulo);
    if (filas.length === 0) {
      return false;
    }
    const cantidadRequerida = Number(filas[0].Cantidad) || 0;
    const totalSeleccionado = this.getTotalSeleccionadoComponente(codArticulo);
    return totalSeleccionado >= cantidadRequerida;
  }

  private getCodigosSeleccionados(): string[] {
    const codigos: string[] = [];
    this.componentes.forEach(c => {
      if (c.ubicacionesSeleccionadas && c.ubicacionesSeleccionadas.length > 0 && Number(c.cantidadEnviada) > 0) {
        if (!codigos.includes(c.CodArticulo)) {
          codigos.push(c.CodArticulo);
        }
      }
    });
    return codigos;
  }

  actualizarEstadoTransferencia() {
    const codigos = this.getCodigosSeleccionados();
    if (codigos.length === 0) {
      this.readyToTransfer = false;
      return;
    }
    this.readyToTransfer = codigos.every(cod => this.cumpleCantidadRequeridaPorCodigo(cod));
  }

  valid(): boolean {
    const codigos = this.getCodigosSeleccionados();
    if (codigos.length === 0) {
      this.show('Debe hacer el picking de al menos un componente!!');
      return false;
    }

    for (const cod of codigos) {
      if (!this.cumpleCantidadRequeridaPorCodigo(cod)) {
        const comp = this.componentes.find(p => p.CodArticulo === cod);
        const totalSeleccionado = this.getTotalSeleccionadoComponente(cod);
        const cantidadRequerida = comp ? (Number(comp.Cantidad) || 0) : 0;
        this.show(
          `La cantidad seleccionada (${totalSeleccionado}) para el componente (${comp ? comp.Articulo : cod}) debe cubrir lo requerido (${cantidadRequerida})!!`
        );
        return false;
      }
    }
    return true;
  }

  /**
   * Construye el mensaje de transferencia compatible con el endpoint tsFromST.
   */
  traducirParaBackend() {
    const conPicking = this.componentes.filter(
      c => c.ubicacionesSeleccionadas && c.ubicacionesSeleccionadas.length > 0
    );
    const primerComp = conPicking[0] || this.componentes[0] || {};
    const primeraOf = this.ofs[0] || {};

    const ms: any = {};
    ms.IdCampania = this.campania.ID;
    ms.Id = primerComp.Id || primerComp.IdST || primeraOf.ID_ST || this.campania.ID;
    ms.NumOF = primerComp.NumOF || primeraOf.NRO_OF;
    ms.NumST = primerComp.NumST || primeraOf.ID_ST;
    ms.Responsable = this.userService.currentUser ? this.userService.currentUser.Nombre : '';
    ms.BodegaOrigen = primerComp.BodegaOrigen || UserServices.codBodegaPorDefecto;
    ms.BodegaDestino = primerComp.BodegaDestino;
    ms.BodegaProd = primerComp.BodegaProd || primerComp.BodegaDestino;
    ms.Componentes = [];

    conPicking.forEach(c => {
      const componente = ms.Componentes.find(p => p.CodArticulo === c.CodArticulo);
      if (!componente) {
        ms.Componentes.push({
          BodegaOrigen: c.BodegaOrigen,
          BodegaDestino: c.BodegaDestino,
          CodArticulo: c.CodArticulo,
          LineNum: c.LineNum,
          CantidadRequerida: c.Cantidad,
          CantidadEnviada: 0,
          Lotes: [],
          ClientId: c.clientId
        });
      }
      ms.Componentes.forEach(msc => {
        if (msc.CodArticulo === c.CodArticulo) {
          const lote = {
            Lote: c.Lote,
            CantidadReservada: c.CantidadReservada,
            CantidadEnviada: c.cantidadEnviada,
            Ubicaciones: []
          };
          c.ubicacionesSeleccionadas.forEach(u => {
            lote.Ubicaciones.push({
              Ubicacion: u.ubicacion,
              Cantidad: u.cantidad
            });
          });
          msc.CantidadEnviada += lote.CantidadEnviada;
          msc.Lotes.push(lote);
        }
      });
    });

    return ms;
  }

  transferirTodo() {
    this.borrarLogServer = true;
    if (!this.valid()) {
      return;
    }
    if (UserServices.bodegaPorDefectoMAT() !== 'ok') {
      this.show(UserServices.bodegaPorDefectoMAT());
      return;
    }

    const newST = this.traducirParaBackend();
    newST.CodBodegaMat = UserServices.codBodegaPorDefecto;
    console.log(newST);

    this.transfiriendo = true;
    this.bodegaService.transferirFromST(newST).subscribe(
      me => {
        this.transfiriendo = false;
        if (me) {
          let msg = '';
          if (me.Error) {
            msg = 'Error: ' + me.Error;
            this.show(msg);
            this.userService.log(msg);
          } else {
            this.readyToTransfer = false;
            this.stService.setTransferirComponentesCompleated();
            msg = 'Transferencia Exitosa ver en SAP registro TS Num: ' + me.DocNum;
            this.show(msg);
            this.userService.log(msg);
            this.cargarLotes();
          }
        } else {
          this.show('ups... algo salió mal');
        }
      },
      error => {
        this.transfiriendo = false;
        this.show((error && error.message) ? error.message : 'Error al transferir los componentes');
      }
    );
  }
}
