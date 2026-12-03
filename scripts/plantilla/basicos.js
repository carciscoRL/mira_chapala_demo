/**@type {HTMLElement} */
let BarraNavegacion = null;

async function CambiarEstadoVarNav(){
    if(!BarraNavegacion){
        BarraNavegacion = document.getElementById("main-nav");
    }

    if(BarraNavegacion.className === "visible"){
        BarraNavegacion.className = "oculto"
    }else{
        BarraNavegacion.className = "visible"
    }
}

function Main(){
    /**@type {Array}  */
    let BarraNavegacion = document.getElementById("main-nav");
    /** @type {HTMLAnchorElement} */
    let sobre_Museo = BarraNavegacion.children[1];
    let salas = BarraNavegacion.children[3];
    let Menu_Sobre_Museo = document.getElementById("sobre-museo");
    let Menu_salas = document.getElementById("salas");

    
    sobre_Museo.onclick = (clickEve) => {
        clickEve.preventDefault();
        if(Menu_Sobre_Museo.className == "oculto"){
            console.log("holaS")
            Menu_Sobre_Museo.className = "visible";
            return;
        }
        console.log("adioses")
        Menu_Sobre_Museo.className = "oculto";
    }

    sobre_Museo.onblur = async() => {
        Menu_Sobre_Museo.className = "oculto";
    }

    salas.onclick = async (clickEve) => {
        clickEve.preventDefault();
        if(Menu_salas.className == "oculto"){

            Menu_salas.className = "visible";
            return;
        }

        Menu_salas.className = "oculto";
    }

    salas.onblur = async() => {
        Menu_salas.className = "oculto";
    }
    

}
