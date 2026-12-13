/*
  REACT CONCEPTS
  - Custom hook     : useProducts() gives products + reload() (same hook as the user page).
  - One form, two modes: "editId" is null when adding and the product id when editing.
                       The same form/state handles Add AND Edit (conditional text and logic).
  - Controlled form : every input's value lives in the "form" state object.
  - useRef          : fileRef lets us clear the file input after saving.
  - Lists + keys    : products drawn with .map(), key={x.id}.
  - CRUD            : Create (productApi.add), Read (useProducts), Update (productApi.update),
                      Delete (productApi.remove) - after each change we call reload().
*/
import { useRef, useState } from 'react'
import Layout from '../components/Layout.jsx'
import CategoryBar, { CATEGORIES } from '../components/CategoryBar.jsx'
import ProductImage from '../components/ProductImage.jsx'
import useProducts from '../hooks/useProducts.js'
import { useAuth } from '../context/AuthContext.jsx'
import { productApi } from '../api/mockApi.js'

const empty = { title: '', price: '', category: CATEGORIES[0], description: '', image: '' }

export default function AdminDashboard() {
  const { user } = useAuth()
  const { products, reload } = useProducts()
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)       // null = adding, number = editing that product
  const [cat, setCat] = useState('All')
  const fileRef = useRef()

  const pickFile = (e) => {
    const f = e.target.files[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => setForm((prev) => ({ ...prev, image: r.result }))   // use previous state safely
    r.readAsDataURL(f)
  }

  const submit = async (e) => {
    e.preventDefault()
    const data = { ...form, price: Number(form.price) }
    if (editId) await productApi.update(editId, data)
    else await productApi.add(data)
    setForm(empty)
    setEditId(null)
    if (fileRef.current) fileRef.current.value = ''
    reload()
  }

  const edit = (x) => {
    setEditId(x.id)
    setForm({ ...x })                                  // fill the form with this product
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const del = async (x) => {
    if (window.confirm(`Delete ${x.title}?`)) {
      await productApi.remove(x.id)
      reload()
    }
  }

  const shown = cat === 'All' ? products : products.filter((x) => x.category === cat)

  return (
    <Layout footer={false}>
      <h2 className="text-xl font-semibold mb-3">Welcome, <span className="text-blue-600">{user.username}</span></h2>

      <form onSubmit={submit} className="card p-4 space-y-3">
        <p className="text-sm font-semibold">{editId ? 'Edit Product' : 'Add Product'}</p>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="input" type="number" min="0" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input ref={fileRef} type="file" accept="image/*" className="input" onChange={pickFile} />
        </div>
        <textarea className="input h-16" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="flex gap-2">
          <button className="btn">{editId ? 'Update Product' : 'Add Product'}</button>
          {editId && <button type="button" className="btn !bg-gray-500" onClick={() => { setEditId(null); setForm(empty) }}>Cancel</button>}
        </div>
      </form>

      <CategoryBar active={cat} onChange={setCat} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {shown.map((x) => (
          <div key={x.id} className="card overflow-hidden">
            <ProductImage src={x.image} alt={x.title} className="w-full h-24" />
            <div className="p-3">
              <p className="text-sm font-medium">{x.title}</p>
              <p className="text-sm">₹{x.price}</p>
              <div className="flex justify-between mt-2">
                <button onClick={() => edit(x)} className="bg-yellow-500 text-white text-xs rounded px-3 py-1.5">Edit</button>
                <button onClick={() => del(x)} className="bg-red-500 text-white text-xs rounded px-3 py-1.5">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}
