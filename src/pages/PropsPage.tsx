import UserCard from "../components/UserCard";
import type { User } from "../types/UserType";

function PropsPage() {
    const user: User = {
        id: 1,
        username: "Kelo",
        email: "kevin@gmail.com"
    };

    return (
        <div id="props-page-container" className=" bg-violet-800 p-3 rounded-2xl shadow-2xl hover:bg-purple-950 hover:scale-105 transition-all">
            <h1 className="text-2xl font-bold">Página de Props</h1>
            <UserCard 
                userToShow={user} 
                hide={false}
            />
        </div>
    );
}

export default PropsPage;