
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
    CantSolicitada: number=0;
    CantBonificacion: number=0;
    price: number;
    productName: string;
    subtotal:number;
    constructor(){
        this.CantSolicitada=0;
        this.CantBonificacion=0;
    }
}
export enum eOrderItemAction{
    Add,
    Edit,
    None
}