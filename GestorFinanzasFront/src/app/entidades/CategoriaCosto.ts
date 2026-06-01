import { Gasto } from "./Gasto";
import { ItemFactura } from "./ItemFactura";

export class CategoriaGasto {
    idCategoria!: number;
    nombre!: string;
    descripcion!: string;

    gastos?: Gasto[];
    itemsFactura?: ItemFactura[];
}