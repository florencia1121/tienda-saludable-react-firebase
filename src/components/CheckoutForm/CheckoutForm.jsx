import React, { useState, useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import { createOrder } from '../../services/productsService'

const CheckoutForm = () => {
  const { cartItems, clearCart } = useContext(CartContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [error, setError] = useState(null)

  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!name || !email || !phone) {
      setError('Completa todos los campos')
      return
    }
    const order = {
      buyer: { name, email, phone },
      items: cartItems.map(i => ({ id: i.id, title: i.title, price: i.price, qty: i.qty })),
      total
    }

    try {
      setLoading(true)
      console.log('Creando orden', order)
      const res = await createOrder(order)
      console.log('Respuesta createOrder:', res)
      const id = res?.id || ('local-' + Date.now())
      setOrderId(id)
      clearCart()
      // mostrar alerta breve con el id para que el usuario lo vea
      alert('Compra confirmada. ID de la orden: ' + id)
    } catch (e) {
      console.error(e)
      setError('Error creando la orden. Intenta más tarde.')
    } finally {
      setLoading(false)
    }
  }

  if (orderId) return (
    <main className="main-container">
      <h2>Gracias por tu compra</h2>
      <p>Tu número de orden es: <strong>{orderId}</strong></p>
      <p>Guarda este id para seguimiento.</p>
      <p>
        <button onClick={() => { navigator.clipboard.writeText(orderId); alert('ID copiado al portapapeles') }}>Copiar ID</button>
      </p>
    </main>
  )

  if (!cartItems.length) return (
    <main className="main-container">
      <h2>Carrito vacío</h2>
      <p>Agrega productos antes de finalizar la compra.</p>
    </main>
  )

  return (
    <main className="main-container">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit} className="checkout-form">
        <label>
          Nombre
          <input value={name} onChange={e => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <label>
          Teléfono
          <input value={phone} onChange={e => setPhone(e.target.value)} />
        </label>

        <p><strong>Total a pagar: ${Number(total).toLocaleString('es-AR')}</strong></p>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>{loading ? 'Procesando...' : 'Confirmar compra'}</button>
      </form>
    </main>
  )
}

export default CheckoutForm
