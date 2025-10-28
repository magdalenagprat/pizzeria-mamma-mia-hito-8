import { Button } from 'react-bootstrap'
import { UserContext } from '../../context/UserContext'
import { useContext, useEffect } from 'react'

const Profile = () => {
    const { logout, token, profile, getProfile } = useContext(UserContext)

    useEffect(() => {
        if (!token) {
            return
        }
        getProfile()
    }, [token])

    return (
        <div>
            <h1>Hola, {profile?.email}</h1>
            <Button variant="dark" onClick={logout}>Cerrar sesión</Button>
        </div>
    )
}

export default Profile