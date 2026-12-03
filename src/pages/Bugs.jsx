import { useState, useEffect } from 'react'
import { consoleLog } from '../services/logService'
import { fetchBugs } from '../services/apiService'
import BugCard from '../components/BugCard'
import BugFilter from '../components/BugFilter'

function Bugs() {
    const [bugs, setBugs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState("");


    useEffect(() => {
        const controller = new AbortController();
        const getBugsFromApi = async () => {
            const result = await fetchBugs(controller.signal);
            if (result.error) {
                consoleLog(result);
                if (result.error.name !== "AbortError") {
                    setError(result.error.message);
                }
            } else {
                setBugs(result.data);
                setError(null);
            }
            setLoading(false);
        }
        getBugsFromApi();

        return () => controller.abort();
    }, [])

    if (loading) {
        return (
            <p className="loading">Cargando Bugs...</p>
        )
    }
    if (error) {
        return (
            <p className="error">Error: {error}</p>
        )
    }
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