import { useState } from 'react'
import type { Product } from '../types'
import { useCart } from '../store'

export default function ProductCard({ p }: { p: Product }) {
  const add = useCart((s) => s.add)
  const [broken, setBroken] = useState(false)
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="flex h-40 items-center justify-center bg-slate-100 text-6xl dark:bg-slate-700">
        {p.thumbnail && !broken ? <img src={p.thumbnail} alt={p.title} loading="lazy" onError={() => setBroken(true)} className="h-full w-full object-contain" /> : (p.emoji ?? '🛍️')}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{p.category}</p>
        <h3 className="font-semibold">{p.title}</h3>
        <p className="text-sm text-amber-500">★ {p.rating.toFixed(1)}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold">${p.price}</span>
          <button onClick={() => add(p)} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 active:scale-95">Add to cart</button>
        </div>
      </div>
    </article>
  )
}
