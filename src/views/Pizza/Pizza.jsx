import { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import { useParams } from 'react-router-dom'

const Pizza = () => {

    const [pizza, setPizza] = useState({
        desc: "",
        id: "",
        img: null,
        ingredients: [],
        name: "",
        price: ""
    })

    const { id } = useParams()

    const url = `http://localhost:5000/api/pizzas/${id}`

    const getData = async (id) => {
        const response = await fetch(url)
        const data = await response.json()
        setPizza(data)
    }

    useEffect(() => {
        getData(id)
    }, [id])

    return (
        <Card style={{ width: '26rem' }}>
            <Card.Img variant="top" src={pizza.img} />
            <Card.Body>
                <Card.Title>Pizza {pizza.name}</Card.Title>
                <Card.Text>
                    <h3>Precio: ${pizza.price.toLocaleString("es-CL")}</h3>
                    <h5>Ingredientes🍕: {pizza.ingredients.join(", ")}</h5>
                    <p>{pizza.desc}</p>
                </Card.Text>
                <Button variant="dark">Añadir🛒</Button>
            </Card.Body>
        </Card>
    )
}

export default Pizza