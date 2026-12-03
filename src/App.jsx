import { useState, useEffect } from 'react'
import Register from './pages/Register'
import { UserProvider } from './context/userContext'
import Bugs from './pages/Bugs'
import './App.css'
import HelloTitle from './components/HelloTitle'
import Navbar from './components/Navbar'
import { FavoriteProvider } from './context/favoritesContext'
import Favorites from './pages/Favorites'

function App() {
  const [page, setPage] = useState("home");

  let body = <Bugs />
  if (page === "register") {
    body = <Register />
  }
  if (page === "favorites") {
    body = <Favorites />
  }

  return (
    <UserProvider>
      <FavoriteProvider>
        <Navbar page={page} onPageChange={setPage} />
        {body}
      </FavoriteProvider>
    </UserProvider>
  )
}

export default App
