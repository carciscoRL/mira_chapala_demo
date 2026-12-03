//@ts-check
import { Rectangulo } from "./Figuras.mjs";
import { Sprite } from "./Sprite.mjs";
import { Texto } from "./Texto.mjs";
import { Pulsable } from "./Pulsable.mjs";
import { Colision } from "./Colision.mjs";
import { Lienzo } from "../Mira-LienzoInteractivo.mjs";
export class Elemento{
    #_posX
    #_posY
    #_capa
    #_color
    /**@type {Texto[]} */
    #_dibujables = [];
    /**@type {Pulsable[]} */
    #_pulsables = [];
    /**@type {Colision[]} */
    #_colisiones = [];
    #_nombre

    get PosX(){
        return this.#_posX;
    }
    get PosY(){
        return this.#_posY;
    }
    get Capa(){
        return this.#_capa;
    }

    get Nombre(){
        return this.#_nombre;
    }

    get Color(){
        return this.#_color;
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
    /**
     * @param {String} nombre 
     */
    set Renombrar(nombre){
        this.#_nombre = nombre;
    }

    /**
     * @param {Number} posX 
     * @param {Number} posY 
     * @param {String} nombre
     * @param {String} color 
     * @param {Elemento[]} escena 
     */
    constructor(posX,posY,nombre, color, escena){
        
        this.#_capa = 0
        this.#_posX = posX;
        this.#_posY = posY;
        this.#_nombre = nombre;
        this.#_color = color;
        
        escena.push(this);
        
    }
    /** @param {Colision} colision 
     *  @param {String} nombre 
    */
    CrearColision(colision, nombre){
        /** @type {Record<string, any>} */ (this)[nombre] = colision;
    }

    /** 
     * @param {Texto} imagen
     *  @param {String} nombre 
    */
    CrearImagen(imagen, nombre){
        /** @type {Record<string, any>} */ (this)[nombre] = imagen;
    }

    /** 
     * @param {Pulsable} pulsable
     *  @param {String} nombre 
    */
    CrearPulsable(pulsable, nombre){
        /** @type {Record<string, any>} */ (this)[nombre] = pulsable;
        this.#_pulsables.push(pulsable);
        
    }

    
}