import { BaseTxObj } from "./baseTxObj";

export class DocCarteraMsg{
    total:number=0;
    toPay:number=0;
    numDoc:string;
    date:string;
    dueDate:string;
    selected:boolean;
    habilitado:boolean;
    tipoDocumento:string;
    editedFromCache:boolean;
    isOnCache: boolean;
    pagado: number=0;
    retenciones: any={};
    pagos: any={};
    porcentajeProntoPago: number=0;
    otroPorcentajeProntoPago: number=0;
    _toPayMasProntoPago: number=0;
    _porcentajePP: number=0;
    get porcentajePP():number{
        this._porcentajePP = 
            (this.porcentajeProntoPago== -1)?
                this.otroPorcentajeProntoPago:
                this.porcentajeProntoPago;
        return this._porcentajePP;
    }
    get toPayMasProntoPago():number{
        this._toPayMasProntoPago= this.toPay - this.toPay*(this.porcentajePP/100);;
        return this._toPayMasProntoPago;
    }
}
