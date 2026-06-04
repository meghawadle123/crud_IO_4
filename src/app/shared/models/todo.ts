export interface Itodo{
     id: string;
    todoItem: string;
    isActive: boolean;
}

export interface IresTodo{
    msg:string;
    data:Itodo;
}