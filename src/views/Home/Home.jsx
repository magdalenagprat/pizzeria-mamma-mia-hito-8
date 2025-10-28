import './Home.css'
// import { pizzas } from '../../pizzas'

import CardPizza from '../../components/CardPizza/CardPizza'
import Header from '../../components/Header/Header'
import { useEffect, useState } from 'react'

const Home = () => {

    const [pizzas, setPizzas] = useState([])

    const url = "http://localhost:5000/api/pizzas"

    const getData = async () => {
        const response = await fetch(url)
        const data = await response.json()
        setPizzas(data)
    }

    useEffect(() => {
        getData()
    }, [])


    return (
        <>
            <Header />
            <div className='cards'>
                {pizzas.map((pizza) =>
                    <CardPizza pizza={pizza} />
                )}
            </div>
        </>
    )
}

export default Home