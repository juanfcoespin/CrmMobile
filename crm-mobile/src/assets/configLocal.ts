const conf=[
    {
        "name": "urlWebServices",
        "value":[
            {
                "endPointName": "cartera",
                "url": "http://localhost/api/vendor/getCarteraByCodVendedor"
            },
            {
                "endPointName": "login",
                "url": "http://localhost/api/vendor/login"
            },
            {
                "endPointName": "clients",
                "url": "http://localhost/api/socioNegocio/getBycodVendedor"
            },
            {
                "endPointName": "products",
                "url": "http://localhost/api/product/getSellProducts"
            },
            {
                "endPointName": "order",
                "url": "http://localhost/api/orden"
            }
        ]
    }
]
export default conf

