
import SolutionsSection from "./SolutionsSection"
function BugCard({ bug,onDelete }) {

    
    function handleDelete(){
        if(confirm("Seguro que quieres borrar el bug?")){
            onDelete(bug._id)
        }
    }
    return (
        <article className="bug__card" key={bug._id}>
            <h3>{bug.name}</h3>
            <button className="bug__delete" onClick={handleDelete}>Eliminar</button>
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