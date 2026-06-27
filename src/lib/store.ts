import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* ── Cart ─────────────────────────────────────────────── */
export interface CartItem {
  id: number; name: string; slug: string;
  price: number; quantity: number; image: string;
  maxQty?: number;
  category?: string;
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  setOpen: (open: boolean) => void
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (id: number) => void
  updateQuantity: (id: number, qty: number) => void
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
      isOpen: false,
      setOpen: (open) => set({ isOpen: open }),
      addItem: (item) => set(s => {
        const exists = s.items.find(i => i.id === item.id)
        if (exists) return { items: s.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i) }
        return { items: [...s.items, { ...item, quantity: item.quantity || 1 }] }
      }),
      removeItem: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
      updateQuantity: (id, qty) => set(s => ({ items: s.items.map(i => i.id === id ? { ...i, quantity: Math.max(1, qty) } : i) })),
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
  id: number; name: string; slug: string;
  price: number; image: string;
  inStock: boolean;
  category?: string;
}

interface WishlistStore {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: number) => void
  clearWishlist: () => void
  isInWishlist: (id: number) => boolean
  toggle: (item: WishlistItem) => void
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
      clearWishlist: () => set({ items: [] }),
      isInWishlist: (id) => get().items.some(i => i.id === id),
      toggle: (item) => set(s => {
        if (s.items.some(i => i.id === item.id)) {
          return { items: s.items.filter(i => i.id !== item.id) }
        }
        return { items: [...s.items, item] }
      }),
    }),
    { name: 'bv-wishlist' }
  )
)

/* ── User ─────────────────────────────────────────────── */
interface User { id: number; name: string; email: string; phone?: string; role?: string }
interface AuthState {
  user: User | null; setUser: (u: User | null) => void; logout: () => void }
export const useUserStore = create<AuthState>(set => ({
  user: null,
  setUser: u => set({ user: u }),
  logout: () => set({ user: null }),
}))
