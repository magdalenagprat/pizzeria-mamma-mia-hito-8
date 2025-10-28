import { useNavigate } from 'react-router-dom'
import './Navbar.css'
import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import { UserContext } from '../../context/UserContext'

const Navbar = () => {
    
    const navigate = useNavigate()

    const { totalCart } = useContext(CartContext)
    const { token, logout } = useContext(UserContext)

    return (
        <nav>
            <div className='left-section'>
                <h5>Pizzería Mamma Mia!</h5>
                <div className='buttons'>
                    <button onClick={() => navigate("/")}>🍕Home</button>
                    {token ? (
                        <>
                            <button onClick={() => navigate("/profile")}>🔓Profile</button>
                            <button onClick={logout}>🔒Logout</button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => navigate("/login")}>🔐Login</button>
                            <button onClick={() => navigate("/register")}>🔐Register</button>
                        </>
                    )
                    }
                </div>
            </div>

            <button className='total-button' onClick={() => navigate("/cart")}>🛒Total ${totalCart.toLocaleString("es-CL")}</button>
        </nav>
    )
}

export default Navbar