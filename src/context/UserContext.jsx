import { createContext, useState } from 'react'

export const UserContext = createContext()

const UserProvider = ({ children }) => {
    const [email, setEmail] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [token, setToken] = useState(null)
    const [profile, setProfile] = useState(null)

    const user = {
        email: email,
        password: contraseña
    }

    const login = async () => {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user),
        })

        const data = await response.json()


        if (data.token) {
            setToken(data.token)
            localStorage.setItem("token", data.token)
            localStorage.setItem("email", data.email)
            alert("Login exitoso")
        } else {
            alert("Credenciales incorrectas")
        }
    }


    const register = async () => {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user),
        })

        const data = await response.json()

        if (!response.ok) {
            alert(data.error);
            return;
        }

        if (data.token) {
            setToken(data.token)
            localStorage.setItem("token", data.token)
            localStorage.setItem("email", data.email)

            alert("Registro exitoso")
        }
    }

    const logout = () => {
        setToken(null)
        localStorage.removeItem("token")
        localStorage.removeItem("email")
    }

    const getProfile = async () => {
        const response = await fetch("http://localhost:5000/api/auth/me", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })

        const data = await response.json()
        setProfile(data)
    }

    return (
        <UserContext.Provider value={{
            email,
            setEmail,
            contraseña,
            setContraseña,
            login,
            token,
            logout,
            register,
            profile,
            getProfile
        }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider