export class Participante {
    id?: number;
    nombre: string;
    nivel: string;
    modalidad: string;

    constructor(nombre: string, nivel: string, modalidad: string) {
        this.nombre = nombre;
        this.nivel = nivel;
        this.modalidad = modalidad;
    }
}