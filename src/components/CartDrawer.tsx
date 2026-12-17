import { useCart } from '../store'

export default function CartDrawer() {
  const { items, open, setOpen, setQty, clear } = useCart()
  const total = items.reduce((n, i) => n + i.product.price * i.qty, 0)
  return (
    <>
      {open && <div className="fixed inset-0 z-20 bg-black/40" onClick={() => setOpen(false)} />}
      <aside className={`fixed right-0 top-0 z-30 flex h-full w-full max-w-sm flex-col bg-white p-5 shadow-xl transition-transform dark:bg-slate-800 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Your cart</h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart" className="text-2xl">×</button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto">
          {items.length === 0 && <p className="text-slate-500">Your cart is empty.</p>}
          {items.map(({ product: p, qty }) => (
            <div key={p.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
              <span className="text-3xl">{p.emoji ?? '🛍️'}</span>
              <div className="flex-1"><p className="text-sm font-medium">{p.title}</p><p className="text-sm text-slate-500">${p.price}</p></div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty(p.id, qty - 1)} className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-600">−</button>
                <span className="w-4 text-center">{qty}</span>
                <button onClick={() => setQty(p.id, qty + 1)} className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-600">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
          <p className="mb-3 flex justify-between text-lg font-bold"><span>Total</span><span>${total.toFixed(2)}</span></p>
          <div className="flex gap-2">
            <button onClick={clear} className="flex-1 rounded-lg border border-slate-300 py-2 dark:border-slate-600">Clear</button>
            <button className="flex-1 rounded-lg bg-indigo-600 py-2 font-medium text-white">Checkout</button>
          </div>
        </div>
      </aside>
    </>
  )
}
