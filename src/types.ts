export interface Product { id: number; title: string; price: number; category: string; rating: number; thumbnail?: string; emoji?: string }
export interface CartItem { product: Product; qty: number }
