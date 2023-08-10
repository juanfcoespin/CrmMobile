import conf from '../../assets/configProduccion';
//import conf from '../../assets/configTest';
//import conf from '../../assets/configLocal';

export class ConfigUtils {
    static urlConsultaLoteArticulo:string = 'http://app.jbp.com.ec/consultaLote?lote=';
    static urlConsultaUbicacion:string = 'http://app.jbp.com.ec/consultaUbicacion?ubicacion=';
//    static urlConsultaLoteArticulo:string = 'http://apptest.jbp.com.ec/consultaLote?lote=';
//    static urlConsultaUbicacion:string = 'http://apptest.jbp.com.ec/consultaUbicacion?ubicacion=';
    static altoEtiqueta:number=95;
    static appName:string='JB - Mobile';
    static getUrlFromEndPointName(endPointName){
        let endPoints= conf.filter(c=>c.name=='urlWebServices').shift();
        if(endPoints){
            let endPoint=endPoints.value.filter(ep=>ep.endPointName==endPointName).shift();
            if(endPoint)
                return endPoint.url;
        } 
        return null;
    }
    
}
