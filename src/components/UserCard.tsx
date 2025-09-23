// props (atributo) hace referencia a lo que se le envía al componente
//deconstrucción del objeto, nombramos las propiedades de lo que envíamos en el objeto

import type { UserCardProps } from "../types/UserType";

function UserCard({
    userToShow,
    hide
}: UserCardProps) {
    return (
        <div id="user-card">
            <h2>{userToShow.username}</h2>
            {hide && <h2>{userToShow.email}</h2>}
        </div>
    );
}

export default UserCard;