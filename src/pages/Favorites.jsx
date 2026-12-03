import { useContext } from "react";
import { FavoriteContext } from "../context/favoritesContext";
import BugCard from "../components/BugCard";

function Favorites() {
    const { favorites } = useContext(FavoriteContext);

    if(favorites.length === 0){
        return <p className="empty">No hay favoritos</p>
    }
    return (
        <section className="bugs__list">
            {favorites.map(bug => (
                <BugCard key={bug._id} bug={bug} />
            ))}
        </section>
    )
}

export default Favorites;