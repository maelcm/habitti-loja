'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  BarChart3,
  ArrowLeft,
  Package,
  ShoppingBag,
  TrendingUp,
  DollarSign,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useOrdersStore } from '@/store/orders'
import { products } from '@/data/products'
import { formatPrice } from '@/lib/utils'

export default function DashboardPage() {
  const { getAllOrders } = useOrdersStore()
  const [orders, setOrders] = useState(getAllOrders())

  useEffect(() => {
    setOrders(getAllOrders())
  }, [getAllOrders])

  const totalVendas = orders.reduce((sum, o) => sum + o.totals.total, 0)
  const ticketMedio = orders.length > 0 ? totalVendas / orders.length : 0
  const pedidosPendentes = orders.filter((o) => o.status === 'pending' || o.status === 'processing').length

  const stats = [
    {
      label: 'Total de Pedidos',
      value: orders.length,
      icon: ShoppingBag,
      color: 'bg-blue-500',
    },
    {
      label: 'Faturamento Total',
      value: formatPrice(totalVendas),
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      label: 'Ticket Médio',
      value: formatPrice(ticketMedio),
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
    {
      label: 'Pedidos Pendentes',
      value: pedidosPendentes,
      icon: Package,
      color: 'bg-orange-500',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link
            href="/admin"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Admin
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-3 rounded-lg text-white">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard de Vendas</h1>
              <p className="text-sm text-gray-600">
                Métricas e performance da loja em tempo real
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className="bg-white rounded-xl shadow-sm border p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-600">
                    {stat.label}
                  </span>
                  <div className={`${stat.color} p-2 rounded-lg text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Últimos Pedidos
            </h3>
            {orders.length === 0 ? (
              <p className="text-gray-500 text-sm">Nenhum pedido ainda.</p>
            ) : (
              <ul className="space-y-3">
                {orders.slice(0, 5).map((order) => (
                  <li
                    key={order.id}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                  >
                    <span className="font-medium text-gray-900">
                      #{order.orderNumber}
                    </span>
                    <span className="text-sm text-gray-600">
                      {formatPrice(order.totals.total)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/admin/orders" className="block mt-4">
              <Button variant="outline" size="sm">
                Ver todos os pedidos
              </Button>
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Catálogo de Produtos
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-8 w-8 text-gray-400" />
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {products.length}
                </p>
                <p className="text-sm text-gray-600">produtos cadastrados</p>
              </div>
            </div>
            <Link href="/admin/produtos">
              <Button variant="outline" size="sm">
                Gerenciar produtos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
