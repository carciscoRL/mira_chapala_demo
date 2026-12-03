import { Elemento } from "./clases/Elemento.mjs";
import { Lienzo } from "./Mira-LienzoInteractivo.mjs";
import { Sprite } from "./clases/Sprite.mjs";
import { Rectangulo } from "./clases/Figuras.mjs";
import { Pulsable } from "./clases/Pulsable.mjs";
import { Parrafo } from "./clases/Parrafo.mjs";
import { SpriteAnimado } from "./clases/SpriteAnimado.mjs";



//1040  *   700 mantel  |   1040    ,   700   
//877   *   600 libro   |   887     ,   1300
//420   *   604 portada |   420     ,   1904
/**
 * @param {Lienzo} lienzo 
 */
export function Libreto(lienzo){
    let libro;
    let atlas_fondo;
    let mantel;
    let libro_sprite;
    let testBoton;
    let arrayRecortes = new Array;
    let hojaSpritesPez;
    let pez;

    atlas_fondo = "./assets/atlas_fondo.webp";
    hojaSpritesPez = "./assets/pez.png";

    libro = new Elemento(0,0,"Libro","#ffffff",lienzo.Escena);

    pez = new SpriteAnimado(312,128,"#ff0000",280,280,hojaSpritesPez,0,0,0,0);


    for(let indice = 0; indice < 30; indice ++){
        arrayRecortes.push(new Rectangulo(160 * indice,0,160,160));
    }

    arrayRecortes = new Array;

    for(let indiceX = 0; indiceX < 15; indiceX ++){
        for(let  indiceY = 0; indiceY < 15;  indiceY ++){
            arrayRecortes.push(new Rectangulo(788 * indiceX,446 * indiceY,446,788));
            
        }
    }
    arrayRecortes.pop();
    arrayRecortes.pop();
    pez.RecortesDeCuadros = arrayRecortes;
    pez.CuadrosPorSegundo = 6;

    pez.AlFinalizarAnimacion = () =>{
        pez.ReiniciarAnimacion();
    }

    mantel = new Sprite(0,0,"#00ff00",512,768,atlas_fondo,0,0,696,1036);
    libro_sprite = new Sprite(256,64,"#00ff00",386,280,atlas_fondo,0,1300,600, 380);
    testBoton = new Pulsable(new Rectangulo(256,64,384,280));
    let ParrafoPruebas = "";
    let ParrafoNuevo = new Parrafo(90,85,ParrafoPruebas,"#000000",30,512,512);

    libro.CrearImagen(mantel, "Mantel");
    libro.CrearPulsable(testBoton, "AbrirLibro");
    libro.CrearImagen(libro_sprite, "Libro_sprite");
    
    libro.AbrirLibro.AlPulsar = () =>{
        /**@type {Sprite}*/
        let libroSprite = libro.Libro_sprite;
        libroSprite.MarcoPosX -= 32;
        libroSprite.Recorte = new Rectangulo(0,700,596, 871);
        libroSprite.MarcoAncho = 512;
        
        testBoton.Forma.PosX -= 176;
        testBoton.Forma.Anchura = 513;
        ParrafoNuevo.Texto = "Lorem ipsum dolor, sit amet consectetur adipisicing elit.\nAlias magnam recusandae perferendis asperiores,\nveniam laudantium autem porro beatae repellendus\nnecessitatibus fuga sequi magni, reprehenderit\n vero explicabo quisquam natus vel modi.";

        pez.PorExistir = () => {
        pez.ReproducirAnimacion();
        }

        libro.AbrirLibro.AlPulsar = () => {};
        
    }
    
    
    

    
    
    lienzo.ActivarPresionable = testBoton;
    
    

    


    lienzo.ActivarDibujable = pez;
    lienzo.ActivarDibujable = ParrafoNuevo;
    lienzo.ActivarDibujable = libro_sprite;
    lienzo.ActivarDibujable = mantel;
    
    


    console.log("El libreto de inicialización del lienzo fue ejecutado correctamente");
    
}