
function BugFilter({onChange}) {

    return (
        <form className="bug__filter">
            <label htmlFor="query">Filtrar por tecnología</label>
            <input type="text" id="query" onChange={onChange} />
        </form>
    )
}


export default BugFilter;