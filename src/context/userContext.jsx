import { createContext, useContext, useState } from "react";

const initialUser = {
    username: "Danel",
    email: null,
    role: null
}

const UserContext = createContext(initialUser)

function UserProvider ({ children }) {
    const [user,setUser] = useState(initialUser);

    return(
        <UserContext value={{user,setUser}} >
            {children}
        </UserContext>
    )
}

export {
    UserContext,
    UserProvider
}