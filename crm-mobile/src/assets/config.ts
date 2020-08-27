const conf=[
    {
        "name": "urlWebServices",
        "value":[
            {
                "endPointName": "cartera",
                "url": "http://services.jbp.com.ec/api/vededor/getCarteraByCodVendedor/24"
            },
            {
                "endPointName": "clients",
                "url": "http://services.jbp.com.ec/api/socioNegocio/getBycodVendedor/24"
            },
            {
                "endPointName": "products",
                "url": "http://services.jbp.com.ec/api/product/getSellProducts"
            },
            {
                "endPointName": "order",
                "url": "http://services.jbp.com.ec/api/orden"
            }
        ]
    }
]
export default conf

