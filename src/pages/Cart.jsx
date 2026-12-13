/*
  REACT CONCEPTS
  - useState      : items (cart rows).
  - useCallback   : "load" keeps the same identity between renders, so useEffect can depend on it.
  - useEffect     : loads the cart once when the page opens.
  - Derived value : total is calculated from items with reduce(), never stored in state.
  - Immutable updates: we never edit items directly; we call the API and load fresh data
    (setItems with a new array makes React re-render).
  - Conditional rendering: empty-cart message.
*/
import { useCallback, useEffect, useState } from 'react'
import Layout from '../components/Layout.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { cartApi } from '../api/mockApi.js'

export default function Cart() {
  const { user } = useAuth()
  const [items, setItems] = useState([])

  const load = useCallback(() => cartApi.get(user.username).then(setItems), [user.username])
  useEffect(() => { load() }, [load])

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  const changeQty = async (i, d) => { await cartApi.setQty(user.username, i.productId, i.qty + d); load() }
  const remove = async (i) => { await cartApi.remove(user.username, i.productId); load() }

  const qtyBtn = 'w-6 h-6 border border-gray-200 dark:border-gray-600 rounded text-xs'

  return (
    <Layout width="max-w-2xl" footer={false}>
      <h2 className="text-xl font-semibold mb-3">Cart</h2>
      <div className="space-y-3">
        {items.map((i) => (
          <div key={i.productId} className="card flex items-center justify-between px-3 py-2">
            <div>
              <p className="text-sm font-medium">{i.title}</p>
              <p className="text-xs text-gray-500">₹{i.price}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm">
                <button className={qtyBtn} onClick={() => changeQty(i, -1)}>-</button>
                <span>{i.qty}</span>
                <button className={qtyBtn} onClick={() => changeQty(i, 1)}>+</button>
              </div>
              <button onClick={() => remove(i)} className="text-sm text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="text-sm text-gray-500">Your cart is empty.</p>}
      <p className="text-right font-bold text-sm mt-3">Total: ₹{total.toFixed(2)}</p>
    </Layout>
  )
}
