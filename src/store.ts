import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product } from './types'

interface CartState {
  items: CartItem[]
  open: boolean
  setOpen: (o: boolean) => void
  add: (p: Product) => void
  setQty: (id: number, qty: number) => void
  clear: () => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (p) => set((s) => {
        const hit = s.items.find((i) => i.product.id === p.id)
        return { items: hit ? s.items.map((i) => i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...s.items, { product: p, qty: 1 }] }
      }),
      setQty: (id, qty) => set((s) => ({ items: s.items.map((i) => i.product.id === id ? { ...i, qty } : i).filter((i) => i.qty > 0) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'shopsphere-cart', partialize: (s) => ({ items: s.items }) }
  )
)
