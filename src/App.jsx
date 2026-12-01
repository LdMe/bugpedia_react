import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import bugsData from "./data/bugs.json"

import './App.css'
import BugCard from './components/BugCard'
import BugFilter from './components/BugFilter'
function App() {
  const [bugs, setBugs] = useState(bugsData.data);
  const [query,setQuery] = useState("");

  if(bugs.length === 0){
    return (
      <p className="no_bugs">No hay bugs</p>
    )
  }
  function handleChange(event){
    setQuery(event.target.value);
  }

  function filterBugs(bugs,query){
    return bugs.filter(bug =>{
      return bug.technologies.some(tech => tech.toLowerCase().includes(query.toLowerCase()))
    })
  }

  function deleteBug(id){
    const newBugs = bugs.filter(bug => bug._id !== id);
    setBugs(newBugs);
  }

  return (
    <>
    <BugFilter onChange={handleChange} />
    <section className="bugs__list">
      {filterBugs(bugs,query).map(bug=> (
        <BugCard key={bug._id} bug={bug} onDelete={deleteBug} />
      ))}
    </section>
    </>
  )
}

export default App
