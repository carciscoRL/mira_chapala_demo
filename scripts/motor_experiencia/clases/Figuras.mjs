//@ts-check

/** @abstract */
export class Forma{

    #_posX = 0;
    #_posY = 0;

    /**
     * @param {Number} posicion
     */
    set PosX(posicion){
        this.#_posX = posicion;
    }
    /**
     * @param {Number} posicion 
     */
    set PosY(posicion){
        this.#_posY = posicion;
    }

    get PosX(){
        return this.#_posX;
    }
    get PosY(){
        return this.#_posY;
    }

    get nombre(){
        return "Indefinida";
    }
    /**
     * @param {CanvasRenderingContext2D} lienzoCtx
     */
    Rellenar(lienzoCtx){}
    
    /**
     * @param {CanvasRenderingContext2D} lienzoCtx
     */
    Entornar(lienzoCtx){}

}

export class Circulo extends Forma{
    /** @type {number} */
    #_radio;

    /**
     * @param {number} radio 
     */
    set Radio(radio){
        this.#_radio = radio;
    }
    get Radio(){
        return this.#_radio;
    }

    get nombre(){
        return "Circulo";
    }
    /**
     * @param {number} radio 
     */
    constructor(radio){
        super();
        this.#_radio = radio;
    }
}

export class Rectangulo extends Forma{
    #_alto
    #_ancho

    get Altura(){
        return this.#_alto;
    }
    get Anchura(){
        return this.#_ancho;
    }
    set Altura(altura){
        this.#_alto = altura
    }
    set Anchura(anchura){
        this.#_ancho = anchura;
    }
    get nombre(){
        return  "Rectangulo";
    }
    /**
     * 
     * @param {Number} altura 
     * @param {Number} anchura
     * @param {Number} posicionX 
     * @param {Number} posicionY 
     */
    constructor(posicionX,posicionY,altura, anchura){
        super();
        this.#_alto = altura;
        this.#_ancho = anchura;
        this.PosX = posicionX;
        this.PosY = posicionY;
    }
}


