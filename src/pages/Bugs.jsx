import { useState, useEffect } from 'react'
import { consoleLog } from '../services/logService'
import { fetchBugs } from '../services/apiService'
import BugCard from '../components/BugCard'
import BugFilter from '../components/BugFilter'
import { useLoaderData } from 'react-router'


const getBugsFromApi = async () => {
    const result = await fetchBugs();
    if (result.error) {
        consoleLog(result);
        throw new Response(result.error.message, { status: 500 });
    } else {
        return result.data;
    }
}

function Bugs() {
    const bugs = useLoaderData()
    const [query, setQuery] = useState("");

    if (bugs.length === 0) {
        return (
            <p className="no_bugs">No hay bugs</p>
        )
    }
    function handleChange(event) {
        setQuery(event.target.value);
    }

    function filterBugs(bugs, query) {
        return bugs.filter(bug => {
            return bug.technologies.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
        })
    }


    return (
        <section className="bugs">
            <BugFilter onChange={handleChange} />
            <section className="bugs__list">
                {filterBugs(bugs, query).map(bug => (
                    <BugCard key={bug._id} bug={bug} />
                ))}
            </section>
        </section>
    )
}

export default Bugs

export {getBugsFromApi}