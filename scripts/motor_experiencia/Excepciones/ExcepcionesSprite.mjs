export class ErrorDePrestamo extends Error{
    constructor(){
        super();
        this.name = "Error de prestamo";
        this.message = "No se puede recibir prestamo de esta clase";
    }
}
