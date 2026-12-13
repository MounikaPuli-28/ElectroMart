// Temporary localStorage "backend". Every function here maps to a Spring Boot endpoint,
// so later only this file changes (replace with axios calls to http://localhost:8080/api/...).
const K = { users: 'em_users', products: 'em_products', carts: 'em_carts' }
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))

const p = (id, title, price, category, description, image) => ({ id, title, price, category, description, image })
const seedProducts = [
  p(1, 'Ear Phone', 399, 'Headphones', 'Boat Latest Ear Phone', '/images/earphone.jpg'),
  p(2, 'Acer Laptop', 39999, 'Laptops', 'Latest Acer Laptops', '/images/acer.jpg'),
  p(3, 'Rice Cooker', 999, 'Appliances', 'Latest Home Appliances', '/images/ricecooker.jpg'),
  p(4, 'Apple I Phone', 129999, 'Mobiles', 'Latest I Phones', '/images/iphone.jpg'),
  p(5, 'Asus Laptop', 29999, 'Laptops', 'Asus Latest Laptop', '/images/asus.jpg'),
  p(6, 'Boat BT EarPhone', 1999, 'Headphones', 'Latest Best Headphones in BT', '/images/boat.jpg'),
  p(7, 'Lenovo Laptop', 19999, 'Laptops', 'Latest Lenovo Laptop', '/images/lenovo.jpg'),
  p(8, 'One Plus 5G', 39999, 'Mobiles', 'Latest One Plus 5G Phone', '/images/oneplus.jpg'),
  p(9, 'Apple MacBook', 99999, 'Laptops', 'Latest Apple MacBook', '/images/macbook.jpg'),
  p(10, 'Realme 5G Phone', 19999, 'Mobiles', 'Latest Realme 5G Phone', '/images/realme.jpg'),
  p(11, 'Redmi Laptop', 69999, 'Laptops', 'Latest Redmi Laptop', '/images/redmi.jpg'),
  p(12, 'BT Speaker', 5999, 'Headphones', 'Latest BT Speaker', '/images/speaker.jpg'),
  p(13, 'Coffee Machine', 3599, 'Appliances', 'Latest Coffee Machine', '/images/coffee.jpg'),
]
if (!localStorage.getItem(K.users)) {
  write(K.users, [
    { username: 'pavan', password: 'pavan123', email: 'pavan@gmail.com', role: 'user', avatar: '' },
    { username: 'swarupa', password: 'swarupa123', email: '', role: 'admin', avatar: '' },
  ])
}
if (!localStorage.getItem(K.products)) write(K.products, seedProducts)

const safe = ({ password, ...u }) => u

export const authApi = {
  async register({ username, email, password, role }) {            // POST /api/auth/register
    const users = read(K.users, [])
    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) throw new Error('Username already exists')
    users.push({ username, email, password, role, avatar: '' })
    write(K.users, users)
  },
  async login({ username, password, role }) {                      // POST /api/auth/login
    const u = read(K.users, []).find((x) => x.username === username && x.password === password && x.role === role)
    if (!u) throw new Error('Invalid username or password')
    return safe(u)
  },
}

export const productApi = {
  async getAll() { return read(K.products, []) },                    // GET /api/products
  async add(prod) {                                                  // POST /api/products
    const list = read(K.products, [])
    const created = { ...prod, id: Date.now() }
    write(K.products, [...list, created]); return created
  },
  async update(id, prod) {                                           // PUT /api/products/{id}
    write(K.products, read(K.products, []).map((x) => (x.id === id ? { ...x, ...prod } : x)))
  },
  async remove(id) {                                                 // DELETE /api/products/{id}
    write(K.products, read(K.products, []).filter((x) => x.id !== id))
  },
}

const carts = () => read(K.carts, {})
export const cartApi = {
  async get(username) { return carts()[username] || [] },            // GET /api/cart/{userId}
  async add(username, prod) {                                        // POST /api/cart
    const all = carts(); const items = all[username] || []
    const found = items.find((i) => i.productId === prod.id)
    if (found) found.qty += 1
    else items.push({ productId: prod.id, title: prod.title, price: prod.price, qty: 1 })
    all[username] = items; write(K.carts, all)
  },
  async setQty(username, productId, qty) {
    const all = carts()
    all[username] = (all[username] || []).map((i) => (i.productId === productId ? { ...i, qty: Math.max(1, qty) } : i))
    write(K.carts, all)
  },
  async remove(username, productId) {
    const all = carts(); all[username] = (all[username] || []).filter((i) => i.productId !== productId); write(K.carts, all)
  },
}

export const profileApi = {
  async update(username, { email, avatar }) {                        // PUT /api/profile
    const users = read(K.users, []).map((u) => (u.username === username ? { ...u, email, avatar } : u))
    write(K.users, users)
    return safe(users.find((u) => u.username === username))
  },
}
