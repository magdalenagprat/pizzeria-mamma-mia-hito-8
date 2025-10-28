import { createContext, useState } from 'react'

export const CartContext = createContext()

const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([])

    const totalCart = cart.reduce((total, item) => {
        return total + item.price * item.count
    }, 0)


    return (
        <CartContext.Provider value={{ cart, setCart, totalCart }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider