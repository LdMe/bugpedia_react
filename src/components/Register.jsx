import { useState } from "react"
import validate,{validatePasswordRepeat} from "../services/validatorService";
import { register } from "../services/apiService";

function Register() {
    const [userData, setUserData] = useState({
        username: "",
        email: "",
        password: "",
        passwordRepeat: ""
    })
    const [error, setError] = useState({
        username: "",
        email: "",
        password: "",
        passwordRepeat: ""
    })

    function handleChange(e) {
        const { name, value } = e.target;
        setUserData((prev) => ({ ...prev, [name]: value }))
        const errorResponse = validate(name, value);
        setError(prev => ({ ...prev, [name]: errorResponse }));
    }

   async function handleSubmit(e){
        e.preventDefault();
        const errorResponse = validatePasswordRepeat(userData.password,userData.passwordRepeat);
        if(errorResponse){
            setError(prev => ({ ...prev, passwordRepeat: errorResponse }));
        }else{
            for(const value of Object.values(error)){
                if(value.length){
                    return;
                }
            }
            const result = await register(userData);
            
        }
    }

    return (
        <form action="" className="register" onSubmit={handleSubmit}>
            <label >
                Nombre de usuario
                <input type="text" name="username" value={userData.username} onChange={handleChange} />
                {error.username.length > 0 && <span className="error">{error.username}</span>}
            </label>
            <label >
                Email
                <input type="email" name="email" value={userData.email} onChange={handleChange} />
                {error.email.length > 0 && <span className="error">{error.email}</span>}
            </label>
            <label >
                Contraseña
                <input type="password" name="password" value={userData.password} onChange={handleChange} />
                <span className="error">{error.password}</span>
            </label>
            <label >
                Repetir contraseña
                <input type="password" name="passwordRepeat" value={userData.passwordRepeat} onChange={handleChange} />
                {error.passwordRepeat.length > 0 && <span className="error">{error.passwordRepeat}</span>}
            </label>
            <button>Registrarse</button>
        </form>
    )
}

export default Register;