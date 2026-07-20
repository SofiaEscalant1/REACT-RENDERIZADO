import { useState } from 'react'
import { formatNumber } from '../utils/formatPrice'
import { pizzaCart } from '../data/pizzas'

export function Cart() {
  const [cart, setCart] = useState(pizzaCart)
  const [removalMessage, setRemovalMessage] = useState('')

  const increase = (id) => {
    setCart((prev) => prev.map((p) => p.id === id ? 
    { ...p, quantity: p.quantity + 1 } : p))
  }

  const decrease = (id) => {
    const currentItem = cart.find((p) => p.id === id)
    const removed = currentItem?.quantity === 1

    setCart((prev) => {
      return prev
        .map((p) => (p.id === id ? { ...p, quantity: p.quantity - 1 } : p))
        .filter((p) => p.quantity > 0)
    })

    if (removed) {
      setRemovalMessage('se quitó de la lista')
      setTimeout(() => setRemovalMessage(''), 2500)
    }
  }

  const total = cart.reduce((s, p) => s + p.price * p.quantity, 0)

  return (
    <main className="container py-4">
      <h2 className="mb-4">Detalles del pedido:</h2>

      <div className="list-group mb-4">
        {cart.map((item) => (
          <div key={item.id} className="d-flex align-items-center justify-content-between mb-3">
            <div className="d-flex align-items-center gap-3">
              <img 
              src={item.img} 
              alt={item.name} 
              style={{ 
                width: 64, 
                height: 48, 
                objectFit: 'cover' }} />
              <div>
                <div className="fw-semibold">{item.name}</div>
                <div className="text-muted">${formatNumber(item.price)}</div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <button 
              type="button" 
              onClick={() => decrease(item.id)} 
              className="btn btn-outline-danger">-</button>
              <div>{item.quantity}</div>
              <button type="button" onClick={() => increase(item.id)} 
              className="btn btn-outline-primary">+</button>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-3">Total: ${formatNumber(total)}</h3>
      {removalMessage && <p className="error text-center mt-3">{removalMessage}</p>}
      <button className="btn btn-dark mt-3">Pagar</button>
    </main>
  )
}

export function CardPizza({ name, price, ingredients, img }) {
  const [addedMessage, setAddedMessage] = useState('')

  const handleAdd = () => {
    setAddedMessage('Añadido al carrito')
    setTimeout(() => setAddedMessage(''), 2000)
  }

  return (
    <div className="card h-100 shadow-sm">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>
        <div className="text-center text-muted mb-2">Ingredientes:</div>
        <ul className="text-muted small mb-4 list-unstyled">
          {ingredients && ingredients.map((ing) => (
            <li key={ing}>- {ing}</li>
          ))}
        </ul>
        <div className="mt-auto">
          <h4 className="fw-bold">Precio: ${formatNumber(price)}</h4>
          <div className="d-flex justify-content-between gap-2 mt-3">
            <button type="button" className="btn btn-outline-secondary flex-grow-1">Ver Más 👀</button>
            <button type="button" className="btn btn-dark flex-grow-1" onClick={handleAdd}>Añadir 🛒</button>
          </div>
          {addedMessage && <p className="noError text-center mt-3">{addedMessage}</p>}
        </div>
      </div>
    </div>
  )
}
