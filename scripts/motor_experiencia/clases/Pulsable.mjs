//@ts-check
import { Forma, Rectangulo } from "./Figuras.mjs";
import { Elemento } from "./Elemento.mjs";
export class Pulsable{
    /**
     * @type {Forma} 
    */
    Forma = new Forma;
    /**
     * 
     * @param {Forma} forma 
     */
    constructor(forma){

        if (forma.nombre  === "Rectangulo"){
            /**
             * @override
             * @type {Rectangulo}
             */
             this.Forma = forma;
        }
        
    }

    AlPulsar(){
        console.log(`Se ha pulsado este Elemento`);
    }
    Alpasar(){
        console.log(`Cursando por encima del elemento`);
    }
    Altocar(){
        console.log(`El elemento ha sido tocado por el cursor`);
    }
    Alsoltar(){
        console.log(`El cursor ha soltado el elemento`);
    }
}