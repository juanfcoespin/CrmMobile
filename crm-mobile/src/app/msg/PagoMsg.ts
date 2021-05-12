import { BaseTxObj } from "./baseTxObj";

export class PagoMsg extends BaseTxObj{
    totalAPagar: number;
    totalPagado: number;
    facturasAPagar: any[]; 
    tipoPago: string;
    photoComprobanteData: string;
    codCliente: string;
    constructor(){
        super();
        this.clear();
    }
    clear(){
        this.totalAPagar=0;
        this.totalPagado=0;
        this.facturasAPagar=[]; 
        this.tipoPago='';
        this.photoComprobanteData=null;
        this.codCliente=null;
    }
}
