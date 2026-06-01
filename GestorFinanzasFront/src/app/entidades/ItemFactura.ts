import { CategoriaGasto } from "./CategoriaCosto";
import { Factura } from "./Factura";
import { Producto } from "./Producto";

export class ItemFactura {
    idItemFactura!: number;
    idFactura!: number;
    idProducto!: number;
    descripcion!: string;
    cantidad!: number;
    idCategoriaGasto!: number;

    factura?: Factura;
    producto?: Producto;
    categoriaGasto?: CategoriaGasto;
}