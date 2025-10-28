import { useContext, useState } from 'react'
import './Cart.css'
import { CartContext } from '../../context/CartContext'
import { UserContext } from '../../context/UserContext'

const Cart = () => {
    const { cart, setCart, totalCart } = useContext(CartContext)
    const { token } = useContext(UserContext)

    const disminuir = (id) => {
        const nuevoCart = cart.map((item) => {
            if (item.id === id) {
                return { ...item, count: item.count - 1 }
            }
            return item
        })
        setCart(nuevoCart)
    }

    const eliminar = (id) => {
        const cartFiltrado = cart.filter((item) => item.id !== id)
        setCart(cartFiltrado)
    }

    const aumentar = (id) => {
        const nuevoCart = cart.map((item) => {
            if (item.id === id) {
                return { ...item, count: item.count + 1 }
            }
            return item
        })
        setCart(nuevoCart)
    }

    const checkout = async () => {
        const response = await fetch("http://localhost:5000/api/checkouts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                cart: cart
            }),
        })

        if (response.ok) {
            alert("Compra exitosa")
        } else {
            alert("Hubo un error durante la compra")
        }
    }

    return (
        <>
            <h3>Detalles del pedido:</h3>
            {cart.map((item) =>
                <li key={item.id}>
                    <img src={item.img} alt={item.name} className='item-img' />
                    <p>{item.name}</p>
                    <p>${(item.price * item.count).toLocaleString("es-CL")}</p>
                    <button onClick={() => {
                        disminuir(item.id)
                        if (item.count === 1) { eliminar(item.id) }
                    }} className='boton-menos'>-</button>
                    <span>{item.count}</span>
                    <button onClick={() => aumentar(item.id)} className='boton-mas'>+</button>
                </li>
            )}
            <h2>Total: ${totalCart.toLocaleString("es-CL")} </h2>
            {token ? <button onClick={checkout}>Pagar</button> : null}
        </>
    )
}

export default Cart