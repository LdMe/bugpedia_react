import { UserProvider } from '../context/userContext'
import Navbar from '../components/Navbar'
import { FavoriteProvider } from '../context/favoritesContext'
import { Outlet } from 'react-router'
function Root() {

  return (
    <UserProvider>
      <FavoriteProvider>
        <Navbar />
        <Outlet />
      </FavoriteProvider>
    </UserProvider>
  )
}

export default Root
