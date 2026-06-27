import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* ── Cart ─────────────────────────────────────────────── */
export interface CartItem {
  id: string; name: string; slug: string
  price: number; image: string; quantity: number; category: string
}

interface CartStore {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  clearCart: () => void
  total: () => number
  count: () => number
  // Legacy aliases (keep for compatibility)
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set(s => {
        const exists = s.items.find(i => i.id === item.id)
        if (exists) return { items: s.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i) }
        return { items: [...s.items, { ...item, quantity: 1 }] }
      }),
      removeItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      updateQuantity: (id, qty) => {
        if (qty <= 0) { get().removeItem(id); return }
        set(s => ({ items: s.items.map(i => i.id === id ? { ...i, quantity: qty } : i) }))
      },
      clearCart: () => set({ items: [] }),
      count: () => get().items.reduce((s, i) => s + i.quantity, 0),
      total: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
      getTotalItems: () => get().items.reduce((s, i) => s + i.quantity, 0),
      getTotalPrice: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
    }),
    { name: 'bv-cart' }
  )
)

/* ── Wishlist ──────────────────────────────────────────── */
export interface WishlistItem {
  id: string; name: string; slug: string
  price: number; image: string; category: string
}

interface WishlistStore {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  toggle: (item: WishlistItem) => void
  isInWishlist: (id: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        if (!get().items.find(i => i.id === item.id))
          set(s => ({ items: [...s.items, item] }))
      },
      removeItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      toggle: (item) => {
        if (get().isInWishlist(item.id)) get().removeItem(item.id)
        else get().addItem(item)
      },
      isInWishlist: (id) => get().items.some(i => i.id === id),
    }),
    { name: 'bv-wishlist' }
  )
)

/* ── User ─────────────────────────────────────────────── */
interface User { id: string; name: string; email: string; phone?: string; role?: string }
interface UserStore { user: User | null; setUser: (u: User | null) => void; logout: () => void }
export const useUserStore = create<UserStore>(set => ({
  user: null,
  setUser: u => set({ user: u }),
  logout: () => set({ user: null }),
}))
