import { useState, useEffect } from "react"
import { ItemList } from "../ItemList/ItemList"
import "./ItemListContainer.css"

export const ItemListContainer = () => {

    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch("/data/products.json")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Hubo un problema al buscar productos")
                }
                return res.json();
            })
            .then((data) => {
                setProducts(data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    return <section className="list-container">
        <h1>Nuestros productos</h1>
        <ItemList list={products} />
    </section>
}