//@ts-check
import { Rectangulo } from "./Figuras.mjs";
export class Texto{
    #_posX;
    #_posY;
    #_capa;
    #_texto = "Texto por defecto";
    #_color = "#000000";
    #_fuente = "Arial";
    #_size= 0;

     
    get PosX(){
        return this.#_posX;
    }
    get PosY(){
        return this.#_posY;
    }
    get Capa(){
        return this.#_capa;
    }
    get Texto(){
        return this.#_texto;
    }
    get Color(){
        return this.#_color;
    }
    get Fuente(){
        return this.#_fuente
    }
    get Size(){
        return this.#_size;
    }

    set PosX(posicionX){
        this.#_posX = posicionX;
    }
    set PosY(posicionY){
        this.#_posY = posicionY;
    }
    set Capa(capa){
        this.#_capa = capa;
    }
    set Texto(texto){
        this.#_texto = texto;
    }
    set Color(color){
        this.#_color = color;
    }
    set Fuente(fuente ){
        this.#_fuente = fuente;
    }
    set Size(size){
        this.#_size = size;
    }

    /**
     * 
     * @param {Number} posicionEnX 
     * @param {Number} posicionEnY 
     * @param {string} texto 
     * @param {String} color
     * @param {Number} size 
     */
    constructor(posicionEnX, posicionEnY, texto, color, size){
        this.#_posX = posicionEnX;
        this.#_posY = posicionEnY;
        this.#_texto = texto;
        this.#_color =  color;
        this.#_capa = 1;

        this.Size = size;

    }

    /**
     * @param {CanvasRenderingContext2D} ctx
     */
    Dibujar(ctx){
        ctx.font = `${this.Size}px ${this.Fuente}`
        ctx.fillStyle = this.Color;
        ctx.fillText(this.Texto, this.PosX,this.PosY);
        this.PorExistir();
    }

    PorExistir(){

    }
}