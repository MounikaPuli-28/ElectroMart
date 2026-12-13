/*
  REACT CONCEPTS
  - Custom hook   : useProducts() loads the products (logic is reused by the admin page too).
  - useState      : cat (selected category), page (current page), toast (message).
  - useMemo       : "filtered" is recalculated ONLY when products or cat change (not on every render).
  - Derived data  : pages and shown are calculated from state, never stored separately.
  - Lists + keys  : shown.map() draws one card per product, key={x.id}.
  - Child -> parent: CategoryBar and Pagination call our setCat / setPage through props.
  - setTimeout    : the toast message disappears after 1.5 seconds.
*/
import { useMemo, useState } from 'react'
import Layout from '../components/Layout.jsx'
import CategoryBar from '../components/CategoryBar.jsx'
import ProductImage from '../components/ProductImage.jsx'
import Pagination from '../components/Pagination.jsx'
import useProducts from '../hooks/useProducts.js'
import { useAuth } from '../context/AuthContext.jsx'
import { cartApi } from '../api/mockApi.js'

const PER_PAGE = 8

export default function UserDashboard() {
  const { user } = useAuth()
  const { products, loading } = useProducts()
  const [cat, setCat] = useState('All')
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState('')

  const filtered = useMemo(
    () => (cat === 'All' ? products : products.filter((x) => x.category === cat)),
    [products, cat]
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const add = async (prod) => {
    await cartApi.add(user.username, prod)
    setToast(`${prod.title} added to cart`)
    setTimeout(() => setToast(''), 1500)
  }

  return (
    <Layout>
      <h2 className="text-xl font-semibold">Welcome, <span className="text-blue-600">{user.username}</span></h2>

      {/* changing category also goes back to page 1 */}
      <CategoryBar active={cat} onChange={(c) => { setCat(c); setPage(1) }} />

      {loading && <p className="text-sm text-gray-500">Loading products...</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {shown.map((x) => (
          <div key={x.id} className="card overflow-hidden">
            <ProductImage src={x.image} alt={x.title} className="w-full h-32" />
            <div className="p-3">
              <p className="text-sm font-medium">{x.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{x.description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="font-semibold text-blue-600 text-sm">₹{x.price}</span>
                <button onClick={() => add(x)} className="btn !px-3 !py-1.5 text-xs">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && shown.length === 0 && <p className="text-sm text-gray-500 mt-6">No products in this category.</p>}
      <Pagination page={page} pages={pages} onChange={setPage} />
      {toast && <div className="fixed bottom-5 right-5 bg-gray-900 text-white text-sm px-4 py-2 rounded-md shadow">{toast}</div>}
    </Layout>
  )
}
