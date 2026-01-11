import React, { useEffect, useState, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../../services/productsService'
import ItemCount from '../ItemCount/ItemCount'
import { CartContext } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'

const ItemDetailContainer = () => {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showCount, setShowCount] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    fetchProductById(id)
      .then(res => setItem(res))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Cargando detalle...</p>
  if (!item) return <p>Producto no encontrado.</p>

  const { addItem } = useContext(CartContext)

  return (
    <main className="main-container">
      <article className="item-detail">
        <img src={item.image} alt={item.title} className="item-image" />
        <div>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          <p><strong>${Number(item.price).toLocaleString('es-AR')}</strong></p>
          {showCount ? (
            <ItemCount
              initial={1}
              stock={item.stock || 10}
              onAdd={(qty) => {
                addItem({ id: item.id, title: item.title, price: item.price, image: item.image }, qty)
                setShowCount(false)
              }}
            />
          ) : (
            <div>
              <p>Producto agregado al carrito.</p>
              <button onClick={() => navigate('/cart')}>Ir al carrito</button>
            </div>
          )}
        </div>
      </article>
    </main>
  )
}

export default ItemDetailContainer
