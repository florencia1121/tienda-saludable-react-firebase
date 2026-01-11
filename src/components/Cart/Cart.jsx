import React, { useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cartItems, removeItem, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  const totalPrice = cartItems.reduce((s, i) => s + i.price * i.qty, 0)

  if (!cartItems.length) return (
    <main className="main-container">
      <h2>Tu carrito está vacío</h2>
      <p><Link to="/">Volver al catálogo</Link></p>
    </main>
  )

  return (
    <main className="main-container">
      <h2>Carrito</h2>
      <ul className="cart-list">
        {cartItems.map(item => (
          <li key={item.id} className="cart-item">
            <div className="cart-item-row">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="cart-item-info">
                <strong>{item.title}</strong>
                <p>{item.qty} x ${Number(item.price).toLocaleString('es-AR')}</p>
                <p>Subtotal: ${Number(item.qty * item.price).toLocaleString('es-AR')}</p>
              </div>
              <div className="cart-item-actions">
                <button onClick={() => removeItem(item.id)}>Eliminar</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: '2rem' }}><strong>Total: ${Number(totalPrice).toLocaleString('es-AR')}</strong></p>
      
      <div className="cart-actions">
        <button onClick={clearCart} style={{ background: '#333', color: '#fff', padding: '0.6rem 1.2rem', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>Vaciar carrito</button>
        <Link to="/" style={{ color: '#0084ff', textDecoration: 'none', padding: '0.6rem 1.2rem' }}>Seguir comprando</Link>
        <Link to="/checkout" style={{ background: '#0084ff', color: '#fff', padding: '0.6rem 1.2rem', borderRadius: '6px', textDecoration: 'none', cursor: 'pointer', fontWeight: '600', display: 'inline-block' }}>Ir a Checkout</Link>
      </div>
    </main>
  )
}

export default Cart
