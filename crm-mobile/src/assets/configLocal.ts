const conf=[
    {
        "name": "urlWebServices",
        "value":[
            {
                "endPointName": "cartera",
                "url": "http://localhost:53628/api/vendor/getCarteraByCodVendedor"
            },
            {
                "endPointName": "login",
                "url": "http://localhost:53628/api/user/login"
            },
            {
                "endPointName": "clients",
                "url": "http://localhost:53628/api/socioNegocio/getBycodVendedor"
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
                "endPointName": "catalogProveedores",
                "url": "http://localhost:53628/api/socioNegocio/getProveedores"
            },
            {
                "endPointName": "bodega",
                "url": "http://localhost:53628/api/bodega"
            },
            {
                "endPointName": "entradaMercanciaCompra",
                "url": "http://localhost:53628/api/EntradaMercanciaCompra"
            }
        ]
    }
]
export default conf

