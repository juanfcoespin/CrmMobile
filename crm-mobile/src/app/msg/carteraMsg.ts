import { BaseTxObj } from "./baseTxObj";

export class DocCarteraMsg{
    total:number;
    toPay:number;
    numDoc:string;
    date:string;
    dueDate:string;
    selected:boolean;
    habilitado:boolean;
    tipoDocumento:string;
    editedFromCache:boolean;
    isOnCache: boolean;
    pagado: number;
    retenciones: any;
    porcentajeProntoPago: number;
    otroPorcentajeProntoPago: number;
}
