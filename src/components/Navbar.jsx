function Navbar({ page, onPageChange }) {

    return (
        <nav>
            <ul>
                <li
                    className={`nav-link ${page === "home" ? "selected" : ""}`}
                    onClick={() => onPageChange("home")}
                >
                    Bugs
                </li>
                <li
                    className={`nav-link ${page === "register" ? "selected" : ""}`}
                    onClick={() => onPageChange("register")}
                >
                    Registro
                </li>
                <li
                    className={`nav-link ${page === "login" ? "selected" : ""}`}
                    onClick={() => onPageChange("login")}
                >
                    Login
                </li>
                <li
                    className={`nav-link ${page === "favorites" ? "selected" : ""}`}
                    onClick={() => onPageChange("favorites")}
                >
                    Favoritos
                </li>
            </ul>
        </nav>
    )
}

export default Navbar