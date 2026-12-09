import { NavLink } from "react-router"
function Navbar() {

    return (
        <nav>
            <ul>
                <li>
                    <NavLink to="/" className={({isActive}) => isActive ? "nav-link selected": "nav-link"}>
                    Bugs
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/registro" className={({isActive}) => isActive ? "nav-link selected": "nav-link"}>
                    Registro
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/favoritos" className={({isActive}) => isActive ? "nav-link selected": "nav-link"}>
                    Favoritos
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar