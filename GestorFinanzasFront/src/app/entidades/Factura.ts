import { Gasto } from "./Gasto";
import { ItemFactura } from "./ItemFactura";
import { Usuario } from "./Usuario";

export class Factura {
    idFactura!: number;
    idUsuario!: number;
    nombreArchivo!: string;
    fechaCarga!: Date;
    fechaEmision!: Date;
    proveedor!: string;
    nitProveedor!: string;
    subTotal!: number;
    impuestos!: number;
    total!: number;
    moneda!: string;

    usuario?: Usuario;
    itemsFactura?: ItemFactura[];
    gastos?: Gasto[];
}