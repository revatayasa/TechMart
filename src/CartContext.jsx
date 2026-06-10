import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((productName) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, productName }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      }
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(product.name)
  }

  // Khusus untuk tombol + di Cart, tanpa toast
  const increaseQty = (id) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item))
  }

  const decreaseQty = (id) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id)
      if (existing.qty === 1) return prev.filter(item => item.id !== id)
      return prev.map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item)
    })
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const clearCart = () => setCart([])

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart, total, toasts }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}