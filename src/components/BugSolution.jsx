
function BugSolution({solution}) {

    return (
        <article className="bug__solution" key={solution._id}>
            <p className="solution__tes">{solution.text}</p>
            <p className="solution__author">Autor: {solution.author ? solution.author.usernamer : "Desconocido"}</p>
            <p className="solution__code">{solution.code}</p>
            <p className="solution__verified">{solution.verified ? "Verificada" : "No Verificada"}</p>
        </article>
    )
}

export default BugSolution