import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { ItemDetail } from "../ItemDetail/ItemDetail";
import "./ItemDetailContainer.css"

export const ItemDetailContainer = () => {
    const [detail, setDetail] = useState({});
    const { id } = useParams();

    useEffect(() => {
        fetch("/data/products.json")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Hubo un problema al buscar productos")
                }
                return res.json();
            })
            .then((data) => {
                const found = data.find(prod => prod.id === Number(id))
                if (found) {
                    setDetail(found);
                } else {
                    throw new Error("Hubo un problema al buscar productos")
                }
            })
            .catch((err) => {
                console.log(err)
            })
    }, [id])

    return (<main className="item-detail-container">
        {Object.keys(detail).length ? (
            <ItemDetail detail={detail} />
        ) : (
            <p>Cargando...</p>
        )}
    </main>
    )
}