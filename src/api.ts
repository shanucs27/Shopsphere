import type { Product } from './types'

const MOCK: Product[] = [
  { id: 1, title: 'Wireless Headphones', price: 79, category: 'electronics', rating: 4.6, emoji: '🎧' },
  { id: 2, title: 'Smart Watch', price: 129, category: 'electronics', rating: 4.4, emoji: '⌚' },
  { id: 3, title: 'Mechanical Keyboard', price: 99, category: 'electronics', rating: 4.8, emoji: '⌨️' },
  { id: 4, title: 'Running Shoes', price: 89, category: 'fashion', rating: 4.3, emoji: '👟' },
  { id: 5, title: 'Denim Jacket', price: 59, category: 'fashion', rating: 4.1, emoji: '🧥' },
  { id: 6, title: 'Sunglasses', price: 35, category: 'fashion', rating: 4.5, emoji: '🕶️' },
  { id: 7, title: 'Ceramic Mug Set', price: 24, category: 'home', rating: 4.7, emoji: '☕' },
  { id: 8, title: 'Desk Lamp', price: 42, category: 'home', rating: 4.2, emoji: '💡' },
  { id: 9, title: 'Indoor Plant', price: 18, category: 'home', rating: 4.9, emoji: '🪴' },
  { id: 10, title: 'Yoga Mat', price: 28, category: 'fitness', rating: 4.4, emoji: '🧘' },
  { id: 11, title: 'Dumbbell Pair', price: 55, category: 'fitness', rating: 4.6, emoji: '🏋️' },
  { id: 12, title: 'Water Bottle', price: 15, category: 'fitness', rating: 4.3, emoji: '🧴' },
]

// Fetches from a public REST API; falls back to local mock data if the request fails.
export async function fetchProducts(): Promise<{ items: Product[]; live: boolean }> {
  try {
    const res = await fetch('https://dummyjson.com/products?limit=24')
    if (!res.ok) throw new Error(String(res.status))
    const data = await res.json()
    return { items: data.products as Product[], live: true }
  } catch {
    return { items: MOCK, live: false }
  }
}
