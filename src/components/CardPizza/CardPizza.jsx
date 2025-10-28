import { useContext } from 'react'
import './CardPizza.css'
import Card from 'react-bootstrap/Card'
import { CartContext } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'

const CardPizza = ({ pizza }) => {
    const { cart, setCart } = useContext(CartContext)

    const navigate = useNavigate()

    const irAPizza = () => {
        navigate(`/pizza/${pizza.id}`)
    }

    const añadirPizza = () => {
        const existe = cart.find((item) => item.id === pizza.id)

        if (existe) {
            const nuevoCart = cart.map((item) => {
                if (item.id === pizza.id) {
                    return { ...item, count: item.count + 1 }
                }
                return item
            })
            setCart(nuevoCart)
            alert(`Pizza ${pizza.name} agregada con éxito`)
        } else {
            setCart([...cart, { ...pizza, count: 1 }])
            alert(`Pizza ${pizza.name} agregada con éxito`)

        }
    }

    return (
        <Card style={{ width: '26rem' }}>
            <Card.Img variant="top" src={pizza.img} />
            <Card.Body>
                <Card.Title>Pizza {pizza.name}</Card.Title>
                <hr />
                <Card.Text className='text-center'>
                    <p>Ingredientes🍕:</p>
                    <ul>
                        {pizza.ingredients.map((ingr) => <li key={ingr}>{ingr}</li>)}
                    </ul>
                    <hr />
                    <h3>Precio: ${pizza.price.toLocaleString("es-CL")}</h3>
                </Card.Text>
                <div className='card-buttons'>
                    <button className='ver-mas' onClick={irAPizza}>Ver Más👀</button>
                    <button className='añadir' onClick={añadirPizza}>Añadir🛒</button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default CardPizza