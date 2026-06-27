'use client'

import Link from 'next/link'
import { ShoppingBag, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useCartStore } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import { useState } from 'react'

export default function CartButton() {
  const { items, removeItem, updateQuantity, count, total } = useCartStore()
  const [open, setOpen] = useState(false)

  const totalItems = count()
  const totalPrice = total()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-[var(--primary-fg)] font-semibold text-sm transition-all shadow-[var(--shadow-md)]"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:block">Cart</span>
          <span className="flex items-center justify-center min-w-[20px] h-5 rounded-full bg-[var(--accent)] text-[var(--primary)] text-[0.6rem] font-black px-1">
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        </button>
      </SheetTrigger>
      
      <SheetContent className="flex flex-col w-full sm:max-w-lg bg-[var(--bg)] border-[var(--border)] p-0">
        <SheetHeader className="p-6 border-b border-[var(--border)]">
          <SheetTitle className="text-[var(--fg)] flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" /> Shopping Cart ({totalItems})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-12 w-12 text-[var(--outline)] mx-auto mb-4" />
              <p className="text-[var(--fg-muted)] font-medium">Your cart is empty</p>
              <Button className="mt-6 bg-[var(--primary)] text-[var(--primary-fg)] hover:bg-[var(--primary-hover)]" onClick={() => setOpen(false)}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="overflow-hidden bg-[var(--surface)] border-[var(--border)]">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-20 h-20 bg-[var(--surface-container-low)] rounded-lg flex items-center justify-center flex-shrink-0 border border-[var(--border-2)]">
                        {/* Placeholder for item image */}
                        <ShoppingBag className="h-6 w-6 text-[var(--outline)]" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-[var(--fg)] truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[var(--fg-subtle)] mb-3">{item.category}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 bg-[var(--surface-container)] rounded-lg p-0.5 border border-[var(--border)]">
                            <button
                              className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-[var(--bg)] transition-colors text-[var(--fg)]"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            
                            <span className="w-6 text-center font-semibold text-sm text-[var(--fg)]">
                              {item.quantity}
                            </span>
                            
                            <button
                              className="h-7 w-7 flex items-center justify-center rounded-md hover:bg-[var(--bg)] transition-colors text-[var(--fg)]"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            <span className="font-bold text-[var(--fg)] text-sm">
                              ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                            <button
                              className="text-[var(--fg-subtle)] hover:text-red-500 transition-colors"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--border)] p-6 bg-[var(--surface-dim)]">
            <div className="flex justify-between items-center mb-6">
              <span className="font-semibold text-[var(--fg-muted)]">Subtotal</span>
              <span className="text-xl font-bold text-[var(--fg)]">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Link href="/cart" onClick={() => setOpen(false)} className="block">
                <Button variant="outline" className="w-full border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-fg)]">
                  View Cart
                </Button>
              </Link>
              
              <Link href="/checkout" onClick={() => setOpen(false)} className="block">
                <Button className="w-full bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] shadow-[var(--shadow-accent)] border-none">
                  Checkout
                </Button>
              </Link>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
