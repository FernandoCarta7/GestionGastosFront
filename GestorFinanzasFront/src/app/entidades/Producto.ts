import { ItemFactura } from "./ItemFactura";

export class Producto {
    idProducto!: number;
    nombre!: string;
    descripcion!: string;
    precioUnidad!: number;

    itemsFactura?: ItemFactura[];
}