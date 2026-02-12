import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { CartItem } from './cart'
import { ShippingService } from '@/lib/shipping'

// Interface do cliente
export interface Customer {
  name: string
  email: string
  phone: string
  cpf: string
  zipCode: string
  address: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
}

// Interface do pedido
export interface Order {
  id: string
  orderNumber: string
  createdAt: string
  customer: Customer
  items: CartItem[]
  shipping: {
    service: ShippingService
    address: string
  }
  payment: {
    method: string
    status: string
  }
  totals: {
    subtotal: number
    shipping: number
    total: number
  }
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  trackingCode?: string
  trackingUrl?: string
}

interface OrdersStore {
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => Order
  getOrderById: (id: string) => Order | undefined
  getOrdersByEmail: (email: string) => Order[]
  updateOrderStatus: (id: string, status: Order['status']) => void
  updateOrderTracking: (id: string, trackingCode: string, trackingUrl?: string) => void
  getAllOrders: () => Order[]
}

// Gera número de pedido sequencial
function generateOrderNumber(): string {
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `HAB${timestamp}${random}`
}

export const useOrdersStore = create<OrdersStore>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: crypto.randomUUID(),
          orderNumber: generateOrderNumber(),
          createdAt: new Date().toISOString(),
        }

        set((state) => ({
          orders: [newOrder, ...state.orders], // Adiciona no início
        }))

        return newOrder
      },

      getOrderById: (id) => {
        return get().orders.find((order) => order.id === id)
      },

      getOrdersByEmail: (email) => {
        const normalized = email.trim().toLowerCase()
        return get().orders.filter(
          (o) => o.customer.email.trim().toLowerCase() === normalized
        )
      },

      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        }))
      },

      updateOrderTracking: (id, trackingCode, trackingUrl) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, trackingCode, trackingUrl } : order
          ),
        }))
      },

      getAllOrders: () => {
        return get().orders
      },
    }),
    {
      name: 'habitti-orders-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
