'use client'

import { useState } from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import Link from 'next/link'
import Image from 'next/image'
import {
  User,
  LogIn,
  UserPlus,
  Package,
  Truck,
  ExternalLink,
  LogOut,
  ChevronRight,
  Clock,
  CheckCircle,
  XCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuthStore } from '@/store/auth'
import { useOrdersStore, Order } from '@/store/orders'
import { formatPrice } from '@/lib/utils'

const statusConfig = {
  pending: { label: 'Pendente', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  processing: { label: 'Processando', icon: Package, color: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Enviado', icon: Truck, color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'Entregue', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelado', icon: XCircle, color: 'bg-red-100 text-red-800' },
}

const TRACKING_URLS: Record<string, (code: string) => string> = {
  'Correios': (c) => `https://rastreamento.correios.com.br/app/index.php?objetos=${encodeURIComponent(c)}`,
  'PAC': (c) => `https://rastreamento.correios.com.br/app/index.php?objetos=${encodeURIComponent(c)}`,
  'SEDEX': (c) => `https://rastreamento.correios.com.br/app/index.php?objetos=${encodeURIComponent(c)}`,
  'Jadlog': (c) => `https://www.jadlog.com.br/jadlog/tracking?cte=${encodeURIComponent(c)}`,
  'Braspress': (c) => `https://www.braspress.com.br/rastreamento?codigo=${encodeURIComponent(c)}`,
}

function getTrackingUrl(code: string, company?: string): string {
  if (!code) return ''
  const fn = company ? TRACKING_URLS[company] : TRACKING_URLS['Correios']
  return (fn ?? TRACKING_URLS['Correios'])(code)
}

function GoogleLoginButton({
  onSuccess,
  onError,
}: {
  onSuccess: () => void
  onError: (msg: string) => void
}) {
  const loginWithGoogle = useAuthStore((s) => s.loginWithGoogle)

  const googleLogin = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      if (!tokenResponse.access_token) return
      fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          const result = loginWithGoogle(data.email || '', data.name || '')
          if (result.success) onSuccess()
          else onError(result.error || '')
        })
        .catch(() => onError('Erro ao conectar com Google'))
    },
    onError: () => onError('Erro ao conectar com Google'),
    flow: 'implicit',
  })

  return (
    <>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-gray-500">ou</span>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        className="w-full gap-2"
        onClick={() => googleLogin()}
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        Continuar com Google
      </Button>
    </>
  )
}

function LoginRegisterForm({
  onSuccess,
}: {
  onSuccess: () => void
}) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login, register } = useAuthStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = mode === 'login'
      ? login(email, password)
      : register(email, password, name)

    setLoading(false)
    if (result.success) {
      onSuccess()
    } else {
      setError(result.error || 'Erro ao processar')
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 max-w-md mx-auto">
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => { setMode('login'); setError('') }}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            mode === 'login' ? 'bg-terracota text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          <LogIn className="h-4 w-4 inline mr-2" />
          Entrar
        </button>
        <button
          type="button"
          onClick={() => { setMode('register'); setError('') }}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            mode === 'register' ? 'bg-terracota text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          <UserPlus className="h-4 w-4 inline mr-2" />
          Cadastrar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
              placeholder="Seu nome"
              required={mode === 'register'}
            />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
            placeholder="seu@email.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
            placeholder="••••••••"
            required
            minLength={6}
          />
          {mode === 'register' && (
            <p className="text-xs text-gray-500 mt-1">Mínimo 6 caracteres</p>
          )}
        </div>
        {error && (
          <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</p>
        )}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Processando...' : mode === 'login' ? 'Entrar' : 'Criar conta'}
        </Button>

        {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
          <GoogleLoginButton onSuccess={onSuccess} onError={setError} />
        )}
      </form>
    </div>
  )
}

function OrderCard({ order }: { order: Order }) {
  const statusInfo = statusConfig[order.status]
  const StatusIcon = statusInfo.icon
  const trackingUrl = order.trackingUrl || (order.trackingCode
    ? getTrackingUrl(order.trackingCode, order.shipping.service.company)
    : '')

  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-gray-900">Pedido #{order.orderNumber}</h3>
            <Badge className={statusInfo.color}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {statusInfo.label}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">
            {new Date(order.createdAt).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            })}
          </p>
          <p className="text-lg font-bold text-terracota mt-1">
            {formatPrice(order.totals.total)}
          </p>
        </div>

        {/* Rastreio */}
        {order.trackingCode && (
          <a
            href={trackingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-terracota/10 text-terracota rounded-lg hover:bg-terracota/20 transition-colors text-sm font-medium"
          >
            <Truck className="h-4 w-4" />
            Rastrear pedido
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Produtos */}
      <div className="mt-4 pt-4 border-t flex gap-3 overflow-x-auto">
        {order.items.slice(0, 3).map((item) => (
          <div key={item.id} className="flex-shrink-0 flex gap-2">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate max-w-[120px]">{item.name}</p>
              <p className="text-xs text-gray-600">{item.quantity}x</p>
            </div>
          </div>
        ))}
        {order.items.length > 3 && (
          <span className="text-sm text-gray-500 self-center">+{order.items.length - 3} itens</span>
        )}
      </div>
    </div>
  )
}

export default function ContaPage() {
  const { currentUser, logout, isAuthenticated } = useAuthStore()
  const { getOrdersByEmail } = useOrdersStore()
  const [showAuth, setShowAuth] = useState(true)

  const myOrders = currentUser ? getOrdersByEmail(currentUser.email) : []
  const sortedOrders = [...myOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-terracota/10 mb-4">
              <User className="h-8 w-8 text-terracota" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Minha Conta</h1>
            <p className="text-gray-600">Faça login para ver seus pedidos e rastrear entregas</p>
          </div>
          <LoginRegisterForm onSuccess={() => setShowAuth(false)} />
          <p className="text-center text-sm text-gray-500 mt-6">
            <Link href="/" className="text-terracota hover:underline">Voltar para a loja</Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header da conta */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-terracota/10 flex items-center justify-center">
                <User className="h-7 w-7 text-terracota" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Olá, {currentUser!.name}</h1>
                <p className="text-gray-600">{currentUser!.email}</p>
              </div>
            </div>
            <Button variant="outline" onClick={logout} className="gap-2">
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>

        {/* Meus Pedidos */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Package className="h-5 w-5 text-terracota" />
            Meus Pedidos
          </h2>

          {sortedOrders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
              <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum pedido ainda</h3>
              <p className="text-gray-600 mb-6">Suas compras aparecerão aqui</p>
              <Link href="/">
                <Button>Ir para a loja</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>

        {/* Resumo rápido */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/"
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border hover:border-terracota transition-colors"
          >
            <span className="font-medium text-gray-900">Continuar comprando</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </Link>
          <Link
            href="/checkout"
            className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border hover:border-terracota transition-colors"
          >
            <span className="font-medium text-gray-900">Finalizar compra</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </Link>
        </div>
      </div>
    </div>
  )
}
