import { useEffect, useMemo, useState } from 'react'
import { fetchProducts } from './api'
import { useCart } from './store'
import type { Product } from './types'
import ProductCard from './components/ProductCard'
import CartDrawer from './components/CartDrawer'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [live, setLive] = useState(false)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState<Sort>('featured')
  const { items, setOpen } = useCart()
  const count = items.reduce((n, i) => n + i.qty, 0)

  useEffect(() => {
    fetchProducts().then((r) => { setProducts(r.items); setLive(r.live) }).finally(() => setLoading(false))
  }, [])

  const cats = useMemo(() => ['All', ...new Set(products.map((p) => p.category))], [products])
  const shown = useMemo(() => {
    const l = products.filter((p) => (cat === 'All' || p.category === cat) && p.title.toLowerCase().includes(q.toLowerCase()))
    if (sort === 'price-asc') return [...l].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...l].sort((a, b) => b.price - a.price)
    if (sort === 'rating') return [...l].sort((a, b) => b.rating - a.rating)
    return l
  }, [products, q, cat, sort])

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-inherit py-4 backdrop-blur">
        <h1 className="text-2xl font-extrabold text-indigo-600">ShopSphere</h1>
        <button onClick={() => setOpen(true)} className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white">🛒 Cart ({count})</button>
      </header>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100" />
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm capitalize ${cat === c ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100'}`}>{c}</button>
        ))}
      </div>
      {loading ? <p>Loading products...</p> : shown.length === 0 ? <p>No products found.</p> : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      )}
      {!loading && <p className="mt-8 text-center text-xs text-slate-500">Data source: {live ? 'live REST API (dummyjson.com)' : 'local mock data (API unreachable)'}</p>}
      <CartDrawer />
    </div>
  )
}
