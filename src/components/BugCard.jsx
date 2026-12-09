
import SolutionsSection from "./SolutionsSection"
import { useContext } from "react";
import { FavoriteContext } from "../context/favoritesContext";
import styles from "./BugCard.module.css";

function BugCard({ bug }) {
    const {isFavorite,toggleFavorite} = useContext(FavoriteContext);
    
    return (
        <article className={styles.card} key={bug._id}>
            <h3>{bug.name}</h3>
            <button className="bug__delete" onClick={()=>toggleFavorite(bug)}>{isFavorite(bug) ? "Quitar": "Añadir"}</button>
            <p className="bug__description">{bug.description}</p>
            <p className="bug__a">Autor: {bug.author ? bug.author.username : "Desconocido"}</p>
            <p className="bug_technologies_title">Tecnologías</p>
            <ul className="bug_technlogies">
                {bug.technologies.map(tech => (
                    <li key={tech}>{tech}</li>
                ))}
            </ul>
            <SolutionsSection solutions={bug.solutions} />

        </article>
    )
}

export default BugCard;