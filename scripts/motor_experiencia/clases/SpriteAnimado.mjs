//@ts-check
import { Sprite } from "./Sprite.mjs";
import { Rectangulo } from "./Figuras.mjs";

export class SpriteAnimado extends Sprite{
    /** @type {Rectangulo[]} */
    #_recortes_de_cuadros = new Array;
    #_cuadroActual = 0;
    #_inicioAnimacion = 0;
    #_finAnimacion = 29;
    #_tiempoParaProximoCuadro = 0;
    #_cuadrosPorSegundo = 0;
    #_frecuenciaDeActualizacion = 0;

    set CuadroActual(cuadro){
        if(cuadro > this.#_recortes_de_cuadros.length || cuadro < 0){
            return;
        }
        this.#_cuadroActual = cuadro
        this.Recorte = this.#_recortes_de_cuadros[this.#_cuadroActual];
    }

    get CuadroActual(){
        return this.#_cuadroActual;
    }

    /** @param {number} cantidadDeCuadros  */
    set CuadrosPorSegundo(cantidadDeCuadros){
        if(cantidadDeCuadros <= 0){
            this.#_frecuenciaDeActualizacion = 0;
            this.#_cuadrosPorSegundo = 0;
            return
        }

        this.#_cuadrosPorSegundo = cantidadDeCuadros;
        this.#_frecuenciaDeActualizacion = 1000 / this.#_cuadrosPorSegundo;
    }
    /** @param {Rectangulo[]} recortes  */
    set RecortesDeCuadros(recortes){
        this.#_recortes_de_cuadros = recortes;
    }

    ReproducirAnimacion(){

        let conteo = Date.now();
        if(conteo >= this.#_tiempoParaProximoCuadro){
            this.CuadroActual = this.#_cuadroActual + 1;
            this.#_tiempoParaProximoCuadro = conteo + this.#_frecuenciaDeActualizacion;
             

            if(this.#_cuadroActual > this.#_finAnimacion) this.AlFinalizarAnimacion();
        }
    }

    AlFinalizarAnimacion(){
        console.log("se finalizó la animacion");
    }

    ReiniciarAnimacion(){
        this.CuadroActual = this.#_inicioAnimacion;
    }
}