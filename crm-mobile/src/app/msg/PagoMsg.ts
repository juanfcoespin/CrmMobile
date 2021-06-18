import { CacheItemMsg } from "./CacheItemMsg";
import { DocCarteraMsg } from "./carteraMsg";

export class PagoMsg extends CacheItemMsg{
    totalAPagar: number;
    totalPagado: number;
    facturasAPagar: DocCarteraMsg[]; 
    tipoPago: string;
    nextDocNum: string; //para poder habilitar el siguiente documento en caso de una edicion
    photoComprobanteData: string;
    comment: string;
    CodigoCuentaJB: string;
    RefBancaria: number;
    FechaVencimientoChequeStr: string;
    constructor(){
        super();
        this.totalAPagar=0;
        this.totalPagado=0;
        this.facturasAPagar=[]; 
        this.tipoPago='';
    }
}
