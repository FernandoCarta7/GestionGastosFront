import { CategoriaGasto } from "./CategoriaCosto";
import { Factura } from "./Factura";

export class Gasto {
    idGasto!: number;
    idFactura!: number;
    idCategoria!: number;
    descripcion!: string;
    monto!: number;
    fechaGasto!: Date;
    fechaCreacion!: Date;

    factura?: Factura;
    categoria?: CategoriaGasto;
}