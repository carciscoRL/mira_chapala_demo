//@ts-check
import { Forma } from "./Figuras.mjs";
import { Elemento } from "./Elemento.mjs";
export class Colision{
    /**@type {Forma} */
    Forma = new Forma;

    constructor(){

    }

    /**
     * @param {Elemento} OtroElemento 
    */
    AlChocar(OtroElemento){
        console.log(`Se ha colisionado con ${OtroElemento}`);
    }
}