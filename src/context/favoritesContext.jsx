import { createContext, } from "react";
import useLocalStorage from "../hooks/useLocalStorage";


const FavoriteContext = createContext([])


function FavoriteProvider({ children }) {
    const [favorites, setFavorites] = useLocalStorage("favorites", []);

    function isFavorite(element) {
        console.log("favorites",favorites)
        return favorites.some(f => f._id === element._id);
    }
    function addFavorite(element) {
        if (!isFavorite(element)) {
            setFavorites(old => ([ ...old, element ]))
        }
    }
    function removeFavorite(element) {
        setFavorites(old => old.filter(f => f._id !== element._id))
    }
    function toggleFavorite(element) {
        if (isFavorite(element)) {
            removeFavorite(element)
        } else {
            addFavorite(element);
        }
    }

    return (
        <FavoriteContext value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
            {children}
        </FavoriteContext>
    )
}

export {
    FavoriteContext,
    FavoriteProvider
}