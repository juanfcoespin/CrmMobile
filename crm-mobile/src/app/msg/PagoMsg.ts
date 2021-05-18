import { BaseTxObj } from "./baseTxObj";
import { DocCarteraMsg } from "./carteraMsg";

export class PagoMsg extends BaseTxObj{
    totalAPagar: number;
    totalPagado: number;
    facturasAPagar: DocCarteraMsg[]; 
    tipoPago: string;
    photoComprobanteData: string;

    CodCliente: string;
    client: string;
    
    constructor(){
        super();
        this.clear();
    }
    clear(){
        this.totalAPagar=0;
        this.totalPagado=0;
        this.facturasAPagar=[]; 
        this.tipoPago='';
    }
}
