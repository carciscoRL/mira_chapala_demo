import { Texto } from "./clases/Texto.mjs";
import { Sprite } from "./clases/Sprite.mjs";
import { Libreto } from "./Libreto.mjs";
import { Pulsable } from "./clases/Pulsable.mjs";
import { Rectangulo } from "./clases/Figuras.mjs";
export class Lienzo extends HTMLElement{
/**@type {HTMLCanvasElement}*/
    #_canvasElement;

    /**@type {CanvasRenderingContext2D} */
    #_context;

    /**
     * @type {object} 
     */
    #_raton ={
        /**@type {Number} */
        PosX : 0,

        /**@type {Number} */
        PosY : 0
    };
    /**@type {Texto[]} */
    #_elementosParaDibujar = [];

    /**@type {Pulsable[]} */
    #_elementosPresionables = [];

    /**@type {any[]} */
    #_elementosDeColision = [];

    /** @type {Pulsable} */
    #_elementoPresionableActivo;

    #_MainSrc;

    #_ultimotoque;
    #_fps

    Escala = 1;
    PantallaCompleta = false;
    Ancho = 768;
    Alto = 512;


    Escena = [];


    set ActivarDibujable(dibujable){
        this.#_elementosParaDibujar.push(dibujable);
    }

    set ActivarPresionable(presionable){
        this.#_elementosPresionables.push(presionable)
    }
    
    set ActivarColision(colision){
        this.#_elementosDeColision.push(colision);
    }

    set InsertarElementosEscena(elemento){

    }

    constructor(){
        super()
        this.style.height = this.Alto + "px";
        this.style.width = this.Ancho  + "px";
        this.style.position = "block";
        this.style.borderRadius = "8px"
    }

    
    /**
     * 
     * @param {Texto[]} elementosDibujar
     */
    #Dibujado2D(elementosDibujar){
        for(let indiceDibujo = elementosDibujar.length - 1; indiceDibujo >= 0; indiceDibujo --){
            elementosDibujar[indiceDibujo].Dibujar(this.#_context);
        }
        
    }
    #Dibujado3D(){
        //console.log("Estoy intentado renderizar en 3D, pero aún no sé...");
    }

    #GestionDibujado(){
        let esteLienzo = this
        let fps = 0;
        let tiempo = new Date()
        let ahora = () => Date.now();
        let tiempoInicial = ahora();
        let tiempoAnterior = tiempoInicial;

        function FuncIntermedia(){  
            esteLienzo.#_context.clearRect(0,0,768,512);
            esteLienzo.#Dibujado3D();
            esteLienzo.#Dibujado2D(esteLienzo.#_elementosParaDibujar);
            
            fps ++;
            esteLienzo.#_context.fillText(`FPS : ${esteLienzo.#_fps}`,0,80, 86);
            if(ahora() -  tiempoAnterior > 999){
                //console.clear()
                tiempoAnterior = ahora();
                esteLienzo.#_fps = fps;
                console.log(fps)
                
                fps = 0;
            }
            requestAnimationFrame(FuncIntermedia);   
        }  
        FuncIntermedia();
    }

    /**
     * @param {string} 
     */
    async #LibretoInicial(Libreto_SRC){
        
        Libreto(this);

    }



    static get observedAttributes(){
        return['src'];
    }

    source

    attributeChangedCallback(name, oldValue, newValue) {
  if (oldValue !== newValue) {
    console.log(`El atributo ${name} cambió de ${oldValue} a ${newValue}`);

  }
}

    connectedCallback(){
        let enlinea = true; //Quizas se use pero no creo
        let debugInfo = new Texto(5,22,`Posición de ratón: 0 , 0`,"#320057",20);
        let RatonDebug = new Sprite(256,0,"#0000C2",32,32,"../../assets/raton.png",0,0,16,16);
        let XD = new Texto(0, 50,"No tocado","#000000", 32);
        let timeoutId; //variable para el reescalado (El cual aun no funciona);

        

        this.#_canvasElement = document.createElement("canvas");
        this.#_canvasElement.style.position = "block";
        this.#_canvasElement.style.backgroundColor = "#777777"
        this.#_canvasElement.style.height = this.Alto + "px";
        this.#_canvasElement.height = this.style.height.slice(0, (this.style.height.length - 2));
        this.#_canvasElement.width = this.style.width.slice(0, (this.style.width.length - 2));
        this.appendChild(this.#_canvasElement);
        this.#_context = this.#_canvasElement.getContext("2d");
        
        
        this.#_elementosParaDibujar.push(debugInfo);
        this.#_elementosParaDibujar.push(RatonDebug);
        this.#_elementosParaDibujar.push(XD);
        this.#_context.scale(this.Escala,this.Escala);

        // Desactivar el suavizado de imágenes
        this.#_context.imageSmoothingEnabled = false;

        // Opcional: prefijos para compatibilidad con navegadores muy antfiguos
        this.#_context.mozImageSmoothingEnabled = false;
        this.#_context.webkitImageSmoothingEnabled = false;
        this.#_context.msImageSmoothingEnabled = false;

        this.#LibretoInicial()

        this.#GestionDibujado();
        //this.#_context.fillText(this.getAttribute("src"),10,10, 512);
        //console.log(this.observedAttributes);
        document.onkeydown = (eventoTeclado) =>{
            if(eventoTeclado.altKey){
                this.requestFullscreen();
            }
            
        }

        document.onkeyup = (eventoTeclado) =>{

        }
        
        this.onmousemove = (EventoRaton) => {
           
        }

        this.onpointerdown = async (EventoPuntero) => {
            XD.Texto = EventoPuntero.buttons
            RatonDebug.Recorte.PosX = 16 * EventoPuntero.buttons;
            if(this.#_elementoPresionableActivo === null) return;

            this.#_elementoPresionableActivo.Altocar();
            this.#_ultimotoque = this.#_elementoPresionableActivo;
            
        }
        window.onpointerup = async (EventoRaton) => {
            RatonDebug.Recorte.PosX = 16 * EventoRaton.buttons;
            if(this.#_elementoPresionableActivo === null) return;
            
            this.#_elementoPresionableActivo.Alsoltar();

            if(this.#_elementoPresionableActivo === this.#_ultimotoque){
                this.#_elementoPresionableActivo.AlPulsar();
            }
        }
        this.onpointermove = async (EventoPuntero) =>{
            EventoPuntero.preventDefault();
            XD.Texto = EventoPuntero.buttons;
            this.setPointerCapture(EventoPuntero.pointerId);
            RatonDebug.Recorte.PosX = 16 * EventoPuntero.buttons;
            this.#_elementosParaDibujar[0].Texto = `Posición de ratón: ${EventoPuntero.offsetX} , ${EventoPuntero.offsetY}`;
            RatonDebug.MarcoPosX = EventoPuntero.offsetX/this.Escala;
            RatonDebug.MarcoPosY = EventoPuntero.offsetY/this.Escala;
            console.log(this.#_elementoPresionableActivo)
            for(let indice = 0; indice  <  this.#_elementosPresionables.length; indice ++){
                /** @type {Rectangulo} */
                let presionableForma = this.#_elementosPresionables[indice].Forma;
                /** @type {Pulsable} */
                let presionable = this.#_elementosPresionables[indice];

                if(presionableForma.nombre === "Indefinida"){
                    continue;
                }
                
                if(EventoPuntero.offsetX/this.Escala > presionableForma.PosX && EventoPuntero.offsetX/this.Escala < (presionableForma.PosX + presionableForma.Anchura)){
                    if(EventoPuntero.offsetY/this.Escala > presionableForma.PosY && EventoPuntero.offsetY/this.Escala < (presionableForma.PosY + presionableForma.Altura)){
                        
                        this.#_elementoPresionableActivo = presionable;
                        presionable.Alpasar();
                        return;
                    }
                } 
            }
            this.#_elementoPresionableActivo = null;
        }
        

        this.oncontextmenu = (e) =>{
            e.preventDefault();
        }
        this.onwheel = (Evento) =>{
            Evento.preventDefault();
        }

        document.onplay=()=>{console.log("XD")};
        window.onoffline = (Evento)=> {
            enlinea = false;
            this.#_context.fillStyle = "#23cc32"
            this.#_context.fillRect(489,3,20,20)
        }
        
        window.ononline = (Evento) => {
            enlinea = true;
            this.#_context.fillStyle = "#cc2332"
            this.#_context.fillRect(489,3,20,20)
        }

        /* Falta ajustar correctamente el reescalado del lienzo 
        window.onresize = () => {
            clearTimeout(timeoutId);
  
            // Espera 200ms después del último movimiento para ejecutar
            timeoutId = setTimeout(() => {
                if(!this.PantallaCompleta){
                    this.Escala =   this.Ancho / window.innerWidth ;
                    this.#_canvasElement.style.
                    console.log(this.Escala);

                    
                }

                this.#_context.scale(this.Escala,this.Escala);
            }, 200);
        }*/
       console.log("El lienzo fue iniciado correctamente"); //Mensaje en consola para verificar el inicio correcto del lienzo

    }
}

customElements.define("mira-lienzo", Lienzo)
function lockChangeAlert() {
  if (document.pointerLockElement === canvas) {
    console.log("El estado de bloqueo del puntero ahora está bloqueado");
    document.addEventListener("mousemove", updatePosition, false);
  } else {
    console.log("El estado de bloqueo del puntero ahora está desbloqueado");
    document.removeEventListener("mousemove", updatePosition, false);
  }
}
document.addEventListener("pointerlockchange", lockChangeAlert, false);