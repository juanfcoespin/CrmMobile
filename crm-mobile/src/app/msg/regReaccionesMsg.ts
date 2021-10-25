import { ThrowStmt } from "@angular/compiler";
import { BaseTxObj } from "./baseTxObj";
import { CacheItemMsg } from "./CacheItemMsg";
import { DocCarteraMsg } from "./carteraMsg";

export class ReaccionesMsg{
    nombres: string;
    apellidos: string;
    sexo: string;
    edad: number;
    pesoKg: number;
    alturaCm: number;
    quienPadecioReaccion: string; //se parametriza del catálogo "quienPadecioReaccionArr"
    padeceOtraEnfermedad: string; //si, no    
}
export class ReaccionesMsgPart2{
    nombreMedicamento: string;
    lote: string;
    fechaCaducidad: string;
    paraQueUtilizoMedicamento: string;
    posologia: string;
    viaAdministracion: string;
    cuandoEmpezo: string;
    quePasoConMedicamento: string;
}


