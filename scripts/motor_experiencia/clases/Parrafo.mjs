//@ts-check
import { Texto } from "./Texto.mjs";
import { Rectangulo } from "./Figuras.mjs";
import { Lienzo } from "../Mira-LienzoInteractivo.mjs";

export class Parrafo extends Texto{
    #Recuadro;

    /**
     * 
     * @param {Number} posicionEnX 
     * @param {Number} posicionEnY 
     * @param {string} texto 
     * @param {string} color 
     * @param {Number} size 
     * @param {Number} ancho 
     * @param {Number} alto 
     */
    constructor(posicionEnX,posicionEnY,texto,color,size,ancho,alto){
        super(posicionEnX,posicionEnY,texto,color,size);
        this.#Recuadro = new Rectangulo(posicionEnX,posicionEnY,alto,ancho);
    }

    /**
     * 
     * @param {CanvasRenderingContext2D} ctx
     */
    Dibujar(ctx){
        /**@type {String []} */
        let linea;
        let aumento = 20;
        linea = this.Texto.split('\n');
        ctx.fillStyle = this.Color
        if(!Array.isArray(linea)){
            ctx.fillText(this.Texto, this.PosX, this.PosY,this.#Recuadro.Anchura);
            return
        }

        for(let indice_linea = 0; indice_linea < linea.length; indice_linea ++){
            //console.log(linea[indice_linea])

            ctx.fillText(linea[indice_linea], this.PosX, this.PosY + aumento * indice_linea,this.#Recuadro.Anchura);
        }
    }
}