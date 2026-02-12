import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Product } from '@/data/products'

export interface CartItem extends Product {
  quantity: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  getTotal: () => number
  getItemsCount: () => number
  getFreeShippingProgress: () => { current: number; target: number; percentage: number; remaining: number }
}

const FREE_SHIPPING_THRESHOLD = 149

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product) => {
        const items = get().items
        const existingItem = items.find((item) => item.id === product.id)

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
        } else {
          set({ items: [...items, { ...product, quantity: 1 }] })
        }
        
        // Abrir carrinho automaticamente
        set({ isOpen: true })
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.id !== productId) })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        set({
          items: get().items.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        })
      },

      clearCart: () => {
        set({ items: [] })
      },

      openCart: () => {
        set({ isOpen: true })
      },

      closeCart: () => {
        set({ isOpen: false })
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen })
      },

      getTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      getItemsCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0)
      },

      getFreeShippingProgress: () => {
        const total = get().getTotal()
        const percentage = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100)
        const remaining = Math.max(FREE_SHIPPING_THRESHOLD - total, 0)

        return {
          current: total,
          target: FREE_SHIPPING_THRESHOLD,
          percentage,
          remaining,
        }
      },
    }),
    {
      name: 'habitti-cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
