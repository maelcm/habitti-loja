'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Package, 
  Download, 
  Copy, 
  CheckCircle, 
  Clock, 
  Truck, 
  XCircle,
  FileJson,
  ArrowLeft 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useOrdersStore, Order } from '@/store/orders'
import { formatPrice } from '@/lib/utils'
import { downloadBlingJSON, copyBlingJSON } from '@/lib/bling'

const statusConfig = {
  pending: { label: 'Pendente', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  processing: { label: 'Processando', icon: Package, color: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Enviado', icon: Truck, color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'Entregue', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelado', icon: XCircle, color: 'bg-red-100 text-red-800' },
}

const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const

export default function OrdersAdminPage() {
  const { getAllOrders, updateOrderStatus, updateOrderTracking } = useOrdersStore()
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null)
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>({})
  
  const orders = getAllOrders()

  const handleStatusChange = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status)
  }

  const handleSaveTracking = (orderId: string) => {
    const code = trackingInputs[orderId]?.trim() ?? ''
    updateOrderTracking(orderId, code)
    setTrackingInputs((prev) => {
      const next = { ...prev }
      delete next[orderId]
      return next
    })
  }

  const handleDownloadBlingJSON = (order: Order) => {
    downloadBlingJSON(order)
  }

  const handleCopyBlingJSON = async (order: Order) => {
    const success = await copyBlingJSON(order)
    if (success) {
      setCopiedOrderId(order.id)
      setTimeout(() => setCopiedOrderId(null), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link 
            href="/admin" 
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Admin
          </Link>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-terracota/10 p-3 rounded-lg">
                <Package className="h-6 w-6 text-terracota" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Gestão de Pedidos
                </h1>
                <p className="text-sm text-gray-600">
                  {orders.length} {orders.length === 1 ? 'pedido' : 'pedidos'} cadastrados
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum pedido ainda
            </h2>
            <p className="text-gray-600 mb-6">
              Os pedidos realizados na loja aparecerão aqui
            </p>
            <Link href="/">
              <Button>Ir para Loja</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const statusInfo = statusConfig[order.status]
              const StatusIcon = statusInfo.icon

              return (
                <div key={order.id} className="bg-white rounded-xl shadow-sm border p-6">
                  {/* Header do Pedido */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Pedido #{order.orderNumber}
                        </h3>
                        <Badge className={statusInfo.color}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleString('pt-BR')}
                      </p>
                    </div>

                    {/* Botões de Exportação Bling */}
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleCopyBlingJSON(order)}
                        className="gap-2"
                      >
                        {copiedOrderId === order.id ? (
                          <>
                            <CheckCircle className="h-4 w-4" />
                            Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copiar JSON para Bling
                          </>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownloadBlingJSON(order)}
                        className="gap-2"
                      >
                        <Download className="h-4 w-4" />
                        Baixar JSON
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Cliente */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Cliente
                      </h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p className="font-medium text-gray-900">{order.customer.name}</p>
                        <p>CPF: {order.customer.cpf}</p>
                        <p>{order.customer.email}</p>
                        {order.customer.phone && <p>{order.customer.phone}</p>}
                      </div>
                    </div>

                    {/* Entrega */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Entrega
                      </h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p className="font-medium text-gray-900">
                          {order.shipping.service.name} - {order.shipping.service.company}
                        </p>
                        <p>Prazo: {order.shipping.service.deliveryTime} dias úteis</p>
                        <p>Frete: {formatPrice(order.shipping.service.price)}</p>
                        {order.trackingCode && (
                          <p className="text-terracota font-medium mt-1">
                            Código rastreio: {order.trackingCode}
                          </p>
                        )}
                        <p className="text-xs mt-2">{order.shipping.address}</p>
                      </div>
                    </div>

                    {/* Produtos */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Produtos ({order.items.length})
                      </h4>
                      <div className="space-y-2">
                        {order.items.slice(0, 2).map((item) => (
                          <div key={item.id} className="flex gap-2">
                            <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-gray-600">
                                {item.quantity}x {formatPrice(item.price)}
                              </p>
                            </div>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <p className="text-xs text-gray-500">
                            +{order.items.length - 2} {order.items.length - 2 === 1 ? 'item' : 'itens'}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Ações Admin: Status e Rastreio */}
                  <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Alterar status</label>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-terracota focus:border-transparent"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {statusConfig[s].label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Código de rastreio</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={trackingInputs[order.id] !== undefined ? trackingInputs[order.id] : (order.trackingCode ?? '')}
                          onChange={(e) =>
                            setTrackingInputs((prev) => ({ ...prev, [order.id]: e.target.value }))
                          }
                          placeholder="Ex: AA123456789BR"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-terracota focus:border-transparent"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleSaveTracking(order.id)}
                        >
                          Salvar
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Totais */}
                  <div className="mt-4 pt-4 border-t flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FileJson className="h-4 w-4 text-terracota" />
                      <span>JSON pronto para importação no Bling ERP</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total do Pedido</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatPrice(order.totals.total)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Informações sobre Bling */}
        {orders.length > 0 && (
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
              <FileJson className="h-5 w-5" />
              Sobre a Exportação para Bling
            </h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• O JSON gerado está no formato da API do Bling ERP</li>
              <li>• Inclui: dados do cliente, itens, frete escolhido e CPF</li>
              <li>• Origem fixa: Mirassol/SP (CEP 15135-098) - Fornecedor Drop de Casa</li>
              <li>• Você pode copiar e colar no Bling ou fazer download do arquivo</li>
              <li>• Ideal para integração manual ou futura automação via API</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
