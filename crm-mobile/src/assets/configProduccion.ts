const conf=[
    {
        "name": "urlWebServices",
        "value":[
            {
                "endPointName": "cartera",
                "url": "http://services.jbp.com.ec/api/vendor/getCarteraByCodVendedor"
            },
            {
                "endPointName": "login",
                "url": "http://services.jbp.com.ec/api/vendor/login"
            },
            {
                "endPointName": "clients",
                "url": "http://services.jbp.com.ec/api/socioNegocio/getBycodVendedor"
            },
            {
                "endPointName": "products",
                "url": "http://services.jbp.com.ec/api/product/getSellProducts"
            },
            {
                "endPointName": "order",
                "url": "http://services.jbp.com.ec/api/orden"
            },
            {
                "endPointName": "pago",
                "url": "http://services.jbp.com.ec/api/pago"
            },
            {
                "endPointName": "syncOrders",
                "url": "http://services.jbp.com.ec/api/orden/getOrdersByVendor"
            }
        ]
    }
]
export default conf

