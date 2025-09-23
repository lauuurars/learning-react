import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import type { User } from "../types/UserType";

function PropsPage() {
    const [showDetails, setShowDetails] = useState(true);
    const [users, setUsers] = useState<User[]>([]); // por defecto es un arreglo vacío
    const [recap, setRecap] = useState(0);
    fetch("/data/users.json");

    useEffect(() => {
        async function getUsers() {
            const data = await fetch("/data/users.json");
            const users = await data.json();
            setUsers(users); //setea la info que se encuentra dentro de los users.
        }

        getUsers();
    }, [recap]); //arreglo de dependencias que impide que se haga un ciclo infinito.

    //useEffect recibe 2 propiedades, una función y unas dependencias, en esta caso por defecto no hay ninguna.
    //cuando el componente cambie su montaje, useEffect se ejecuta

    function handleClick() {
        setShowDetails(prev => !prev);
    }

    function getInfo() {
        setRecap(prev => prev + 1);
    }

    return (
        <div id="props-page-container" className=" bg-violet-800 p-3 rounded-2xl shadow-2xl hover:bg-purple-950 hover:scale-105 transition-all">
            <h1 className="text-2xl font-bold">Página de Props</h1>
            <button onClick={getInfo}>
                Solicitar información
            </button>
            <button onClick={handleClick}>
                Presioname
            </button>

            {
                users.map(user => (
                    <UserCard 
                        userToShow={user}
                        hide={showDetails}
                    />
                ))
            }
        </div>
    );
}

export default PropsPage;