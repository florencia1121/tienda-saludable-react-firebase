import { db } from '../firebase'
import { collection, getDocs, query, where, doc, getDoc, addDoc, serverTimestamp } from 'firebase/firestore'

export const fetchProducts = async (categoryId) => {
  if (!db) return []

  try {
    const coll = collection(db, 'products')
    let q = coll
    if (categoryId) q = query(coll, where('category', '==', categoryId))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  } catch (e) {
    console.error('Error fetching products from Firestore:', e)
    return []
  }
}

export const fetchProductById = async (id) => {
  if (!db) return null

  try {
    const ref = doc(db, 'products', id)
    const snap = await getDoc(ref)
    return snap.exists() ? { id: snap.id, ...snap.data() } : null
  } catch (e) {
    console.error('Error fetching product by id from Firestore:', e)
    return null
  }
}

export const createOrder = async (orderData) => {
  if (!db) {
    console.warn('Firestore no disponible — la orden no se subirá. Se devolverá un id simulado.')
    return { id: 'local-' + Date.now() }
  }

  try {
    const ordersColl = collection(db, 'orders')
    const payload = { ...orderData, createdAt: serverTimestamp() }
    const ref = await addDoc(ordersColl, payload)
    return { id: ref.id }
  } catch (e) {
    console.error('Error creando orden en Firestore:', e)
    throw e
  }
}

export default { fetchProducts, fetchProductById, createOrder }
