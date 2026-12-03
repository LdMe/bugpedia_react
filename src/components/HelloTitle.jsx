import { useContext } from "react"
import { UserContext } from "../context/userContext"

function HelloTitle(){
    const {user} = useContext(UserContext)
    return (
        <h1>Hola {user.username || "Invitado"}</h1>
    )
}

export default HelloTitle;