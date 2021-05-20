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
                "url": "http://localhost:53628/api/vendor/login"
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
            }
        ]
    }
]
export default conf

