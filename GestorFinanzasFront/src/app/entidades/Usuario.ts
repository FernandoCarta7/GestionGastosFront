import { Factura } from "./Factura";

export class Usuario {
    idUsuario!: number;
    nombre!: string;
    apellido!: string;
    email!: string;
    fechaRegistro!: Date;

    facturas?: Factura[];
}