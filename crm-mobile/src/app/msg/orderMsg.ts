
export class Order{
    Id: number;
    CodCliente: string;
    Comentario: string;
    Lines: OrderItem[];
    total: number;
    synchronized: boolean;
    orderDate: string;
    constructor(){
        this.Lines=[];
        this.total=0;
        this.synchronized=false;
    }
    
    
}
export class OrderItem{
    CodArticulo: string;
    CantSolicitada: number;
    CantBonificacion: number;
    price: number;
    productName: string;
    subtotal:number;
    itemCssClass: string;
    constructor(){
        this.CantSolicitada=0;
        this.CantBonificacion=0;
    }
    getCantBruta(){
        return this.CantSolicitada + this.CantBonificacion;
    }
}
export enum eOrderItemAction{
    Add,
    Edit,
    None
}