import { useState } from "react";

function Button() {
    //Instrucciones de JS
    const [isUserActive, setIsUserActive] = useState(false); //entre el parentesis va en que se inicia la variable

    function changeState() {
        setIsUserActive(!isUserActive); //pasamos la variable de true a false y viceversa
    }

    return (
        <button 
            style={{
                backgroundColor: isUserActive ? "green" : "red" //podemos combinar código de JS en estilos
            }}
            onClick={changeState} 
            // hace referencia a la acción que ocurre cuando el usuario da click al botón
        >
            {isUserActive ? "El usuario está activado :3" : "El usuario no está activado :c"}
        </button>
    );
}

export default Button;