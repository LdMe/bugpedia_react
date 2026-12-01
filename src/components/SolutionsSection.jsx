import BugSolution from "./BugSolution";
function SolutionsSection({ solutions }) {

    if (solutions.length === 0) {
        return <p className="no_solutions">No tiene solución</p>
    }
    return (
        <>
            <p className="bug__solutions_title">Soluciones:</p>
            <section className="bug__solutions">
                {solutions.map(solution => (
                    <BugSolution key={solution._id} solution={solution} />
                ))}
            </section>
        </>
    )

}

export default SolutionsSection;