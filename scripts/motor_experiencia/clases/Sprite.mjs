//@ts-check
import { Rectangulo } from "./Figuras.mjs";
import { Texto } from "./Texto.mjs";
import { ErrorDePrestamo } from "../Excepciones/ExcepcionesSprite.mjs";
let DEBUG = "deb"

export class Sprite extends Texto{
    #_imagen;
    #_imagen_src;
    #_recuadro;
    #_recorte_imagen;
    set Imagen(direccion_imagen){
        let imagen = new Image();
        if(typeof(direccion_imagen) !== "string"){
            console.error("No se proporciono una direccion a una imagen");
            return;
        }

        imagen.src = direccion_imagen;
        this.#_imagen = imagen;
    }
    /**
     * @param {Rectangulo} recuadro 
     */
  
    /**
     * @param {Rectangulo} recorte 
     */
    set Recorte(recorte){
        this.#_recorte_imagen = recorte;
    }

    get Imagen(){
        return this.#_imagen;
    }
    get Imagen_src(){
        return this.#_imagen_src;
    }

    /**@param {Number} posicionX  */
    set MarcoPosX(posicionX){
        this.#_recuadro.PosX = posicionX - this.#_recuadro.Anchura/2;
    }
    /**@param {Number} posicionY */
    set MarcoPosY(posicionY){
        this.#_recuadro.PosY = posicionY - this.#_recuadro.Altura/2;
    }
    /**@param {Number} ancho  */
    set MarcoAncho(ancho){
        this.#_recuadro.Anchura = ancho;
    }
    /**@param {Number} alto  */
    set MarcoAlto(alto){
        this.#_recuadro.Altura = alto;
    }


    get MarcoPosX(){
        return this.#_recuadro.PosX;
    }
   
    get MarcoPosY(){
        return this.#_recuadro.PosY;
    }
    
    get MarcoAncho(){
        return this.#_recuadro.Anchura;
    }
    
    get MarcoAlto(){
        return this.#_recuadro.Altura;
    }


    
    get Recorte(){
        return this.#_recorte_imagen;
    }
    
    /**
     * @param {Number} posicionEnX 
     * @param {Number} posicionEnY 
     * @param {String} color 
     * @param {Number} alto 
     * @param {Number} ancho 
     * @param {String} imagen_src
     * @param {Number} posRecorteX 
     * @param {Number} posRecorteY 
     * @param {Number} altoRecorte 
     * @param {Number} anchoRecorte 
     */
    constructor(posicionEnX,posicionEnY,color,alto, ancho, imagen_src, posRecorteX,posRecorteY,altoRecorte,anchoRecorte){
        
        super(posicionEnX,posicionEnY,DEBUG,color, 10);
        this.#_imagen_src = imagen_src;
        this.#_imagen = new Image();
        this.#_imagen.src = imagen_src;
        this.#_recuadro = new Rectangulo(posicionEnX,posicionEnY,alto,ancho);
        this.#_recorte_imagen = new Rectangulo(posRecorteX,posRecorteY,altoRecorte,anchoRecorte);
    }
    /**
     * @param {CanvasRenderingContext2D} ctx 
     */
    Dibujar(ctx){

        ctx.strokeStyle = (this.Color + "77")
        ctx.font = (this.Size + "px " + this.Fuente);
        ctx.drawImage(this.Imagen,Math.floor(this.Recorte.PosX), Math.floor(this.Recorte.PosY),Math.floor(this.Recorte.Anchura),Math.floor(this.Recorte.Altura), Math.floor(this.MarcoPosX),Math.floor(this.MarcoPosY),Math.floor(this.MarcoAncho),Math.floor(this.MarcoAlto));
        ctx.strokeText(this.Texto,this.MarcoPosX,this.MarcoPosY, this.MarcoAncho);
        ctx.strokeRect(this.MarcoPosX,this.MarcoPosY,this.MarcoAncho,this.MarcoAlto);

        this.PorExistir();
    }

    /**s
     * @param {Sprite} prestamista 
     */
    PedirImagenPrestadaA(prestamista/*Aunque nunca lo vaya a regresar XD*/){
        if(!(prestamista instanceof Sprite ) ){
            throw new ErrorDePrestamo();
        }

        this.#_imagen_src = prestamista.Imagen_src;
        this.#_imagen = prestamista.Imagen;

    }
}   