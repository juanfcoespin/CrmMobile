import { BaseTxObj } from "./baseTxObj";
import { CacheItemMsg } from "./CacheItemMsg";
import { DocCarteraMsg } from "./carteraMsg";

export class PagoMsg extends CacheItemMsg{
    totalPagado:number=0; 
    facturasAPagar: DocCarteraMsg[]; 
    tiposPago: TipoPagoMsg[]; 
    nextDocNum: string; //para poder habilitar el siguiente documento en caso de una edicion
    photoComprobanteData: string;
    comment: string;
    _totalAPagar: number=0;
    constructor(){
        super();
        this.facturasAPagar=[]; 
        this.tiposPago=[];
    }
    get totalAPagar(): number{
        this._totalAPagar=0;
        this.facturasAPagar.forEach(fact=>{
            this._totalAPagar+=fact.toPayMasProntoPago;
        });
        if(this._totalAPagar<0)
            this._totalAPagar=0;
        return this._totalAPagar;
    }
    // set totalAPagar(value){
    //     this._totalAPagar=value;
    // }
    static setTotalPagado(me: PagoMsg){
        me.totalPagado=0;
        if(me.tiposPago && me.tiposPago.length>0){
            me.tiposPago.forEach(tp=>me.totalPagado+=tp.monto);
        }
    }
}
export class TipoPagoMsg extends BaseTxObj{
    tipoPago: string;
    monto: number;
    bancoTxt: string;
    //cheque
    CodigoBanco: string;
    FechaVencimientoChequeStr: string;
    NumCheque: number;
    Posfechado: string;

    //transferencia
    CodigoCuentaJB: string;
    NumTransferencia: number;

    constructor(){
        super();
    }
    
}
