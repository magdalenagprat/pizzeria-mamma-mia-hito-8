import { Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom"

const NotFound = () => {
    const navigate = useNavigate()

    return (
        <div>
            <h1>La ruta que intentas consultar no existe</h1>
            <Button variant="warning" onClick={() => navigate("/")}>Volver a inicio</Button>
        </div>
    )
}

export default NotFound