const conf=[
    {
        "name": "urlWebServices",
        "value":[
            {
                "endPointName": "cartera",
                "url": "http://localhost:53628/api/vendor/getCarteraByCodVendedor"
            },
            {
                "endPointName": "clients",
                "url": "http://localhost:53628/api/socioNegocio/getBycodVendedor"
            },
            {
                "endPointName": "socioNegocio",
                "url": "http://localhost:53628/api/socioNegocio"
            },
            {
                "endPointName": "products",
                "url": "http://localhost:53628/api/product/getSellProducts"
            },
            {
                "endPointName": "order",
                "url": "http://localhost:53628/api/orden"
            },
            {
                "endPointName": "pago",
                "url": "http://localhost:53628/api/pago"
            },
            {
                "endPointName": "syncOrders",
                "url": "http://localhost:53628/api/orden/getOrdersByVendor"
            },
            {
                "endPointName": "banks",
                "url": "http://localhost:53628/api/catalogos/getbancosecuador"
            },
            {
                "endPointName": "reacciones",
                "url": "http://localhost:53628/api/reacciones/"
            },
            {
                "endPointName": "catalogReacciones",
                "url": "http://localhost:53628/api/reacciones/getCatalogos"
            },
            {
                "endPointName": "catalogProveedoresEM",
                "url": "http://localhost:53628/api/socioNegocio/getProveedoresEM"
            },
            {
                "endPointName": "bodega",
                "url": "http://localhost:53628/api/bodega"
            },
            {
                "endPointName": "entradaMercanciaCompra",
                "url": "http://localhost:53628/api/EntradaMercanciaCompra"
            },
            {
                "endPointName": "user",
                "url": "http://test.jbp.com.ec/api/user"
            },
            {
                "endPointName": "bodegasConUbicaciones",
                "url": "http://localhost:53628/api/bodega/getBodegasConUbicaciones"
            },
            {
                "endPointName": "bodegas",
                "url": "http://localhost:53628/api/bodega/getBodegas"
            },
            {
                "endPointName": "ubicaciones",
                "url": "http://localhost:53628/api/bodega/getUbicaciones"
            },
            {
                "endPointName": "transferenciaStock",
                "url": "http://localhost:53628/api/tsUbicaciones"
            },
            {
                "endPointName": "tsFromST",
                "url": "http://localhost:53628/api/tsFromST"
            },
            {
                "endPointName": "solicitudTransferencia",
                "url": "http://localhost:53628/api/st"
            },
            {
                "endPointName": "urlConsultaLoteArticulo",
                "url": "http://localhost:53628/consultaLote?lote="
            },
            {
                "endPointName": "urlConsultaUbicacion",
                "url": "http://localhost:53628/consultaUbicacion?ubicacion="
            },

            {
                "endPointName": "infoVisitador",
                "url": "http://localhost:3000/visitador/getByMail"
            },
            {
                "endPointName": "visitador",
                "url": "http://localhost:3000/visitador"
            },
            {
                "endPointName": "visitas",
                "url": "http://localhost:3000/visitador/saveVisitas"
            },
            {
                "endPointName": "visitasPendientes",
                "url": "http://localhost:3000/visitador/getVisitasPendientesByEmailRepresentante"
            },
            {
                "endPointName": "medicos",
                "url": "http://localhost:3000/medico/getByEmailRepresentante"
            },
            {
                "endPointName": "farmacias",
                "url": "http://localhost:3000/farmacia/getByEmailRepresentante"
            },
            {
                "endPointName": "inventario",
                "url": "http://localhost:3000/articulo/getInventarioByEmailRepresentante"
            },
            
            
            {
                "endPointName": "articulosVenta",
                "url": "http://localhost:3000/articulo/getArticulosVenta"
            },
            {
                "endPointName": "distribuidores",
                "url": "http://localhost:3000/distribuidor/getall"
            },
        ]
    },
    {
        "name": "masterPwd",
        "value": "AtLsV971*"
    }
]
export default conf

