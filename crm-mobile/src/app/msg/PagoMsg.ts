import { BaseTxObj } from "./baseTxObj";
import { CacheItemMsg } from "./CacheItemMsg";
import { DocCarteraMsg } from "./carteraMsg";

export class PagoMsg extends CacheItemMsg{
    totalAPagar: number;
    totalPagado:number=0; 
    static setTotalPagado(me: PagoMsg){
        me.totalPagado=0;
        if(me.tiposPago && me.tiposPago.length>0){
            me.tiposPago.forEach(tp=>me.totalPagado+=tp.monto);
        }
    }
    facturasAPagar: DocCarteraMsg[]; 
    tiposPago: TipoPagoMsg[]; 
    nextDocNum: string; //para poder habilitar el siguiente documento en caso de una edicion
    photoComprobanteData: string;
    comment: string;
    constructor(){
        super();
        this.totalAPagar=0;
        this.facturasAPagar=[]; 
        this.tiposPago=[];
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
