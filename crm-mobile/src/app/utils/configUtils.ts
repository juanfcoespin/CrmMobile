//import conf from '../../assets/configProduccion';
import conf from '../../assets/configTest';
//import conf from '../../assets/configLocal';

export class ConfigUtils {
    static urlConsultaLoteArticulo:string = 'http://app.jbp.com.ec/getInfoLote/';
    static urlConsultaUbicacion:string = 'http://app.jbp.com.ec/consultaUbicacion?ubicacion=';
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
