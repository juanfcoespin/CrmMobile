import { BaseTxObj } from "./baseTxObj";

export class Order extends BaseTxObj{
    Id: number;
    CodCliente: string;
    Comentario: string;
    Lines: OrderItem[];
    total: number;
    totalWithStock: number;
    totalWithOutStock:number;
    synchronized: boolean;
    orderDate: string;
    client: string;
    toSync: boolean=false; // used on notification tab for send to bdd
    constructor(){
        super();
        this.Lines=[];
        this.total=0;
        this.totalWithOutStock=0;
        this.totalWithStock=0;
        this.synchronized=false;
    }
    
}
export class OrderItem{
    key: string;
    CodArticulo: string;
    CantSolicitada: number;
    CantBonificacion: number;
    stock:number;
    price: number;
    productName: string;
    subtotal:number;
    itemCssClass: string;
    constructor(){}
}
export enum eOrderItemAction{
    Add,
    Edit,
    Delete,
    None
}
export enum eCacheOrderType{
    Edit,
    View
}