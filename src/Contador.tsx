import { useState } from "react";

function Contador() {
    const [counter, setCounter] = useState(0); // solo si es un estado la pág mostrará los cambios en pantalla
    return ( //la etiqueta vacía <> nos muestra que todo esta agrupado, sin necesidad de especificar una etiqueta
        <> 
            <p>Contador es: {counter}</p>
            <button onClick={() => setCounter(valorAnterior => valorAnterior + 1)}>  
                Presioname!!
            </button>
        </>
    );
}

export default Contador;