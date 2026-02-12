'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Package, Truck, CreditCard, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart'
import { useOrdersStore } from '@/store/orders'
import { useAuthStore } from '@/store/auth'
import { formatPrice } from '@/lib/utils'
import { 
  calculateShipping, 
  formatZipCode, 
  validateZipCode,
  ShippingService,
  ORIGIN_CEP 
} from '@/lib/shipping'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotal, clearCart } = useCartStore()
  const { addOrder } = useOrdersStore()
  const { currentUser } = useAuthStore()

  // Estados do formulário
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerCpf, setCustomerCpf] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [address, setAddress] = useState('')
  const [number, setNumber] = useState('')
  const [complement, setComplement] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')

  // Estados de frete
  const [shippingServices, setShippingServices] = useState<ShippingService[]>([])
  const [selectedShipping, setSelectedShipping] = useState<ShippingService | null>(null)
  const [loadingShipping, setLoadingShipping] = useState(false)
  const [shippingError, setShippingError] = useState('')

  // Estados de processamento
  const [processing, setProcessing] = useState(false)

  const subtotal = getTotal()
  const shippingCost = selectedShipping?.price || 0
  const total = subtotal + shippingCost

  // Preencher dados do usuário logado
  useEffect(() => {
    if (currentUser) {
      setCustomerName(currentUser.name)
      setCustomerEmail(currentUser.email)
    }
  }, [currentUser])

  // Calcular frete
  const handleCalculateShipping = async () => {
    if (!validateZipCode(zipCode)) {
      setShippingError('CEP inválido')
      return
    }

    setLoadingShipping(true)
    setShippingError('')
    
    const result = await calculateShipping({
      destinationZipCode: zipCode,
      items,
    })

    setLoadingShipping(false)

    if (result.success) {
      setShippingServices(result.services)
      if (result.services.length > 0) {
        setSelectedShipping(result.services[0]) // Seleciona o mais barato
      }
    } else {
      setShippingError(result.error || 'Erro ao calcular frete')
    }
  }

  // Finalizar pedido
  const handleFinishOrder = async () => {
    // Validações
    if (!customerName || !customerEmail || !customerCpf) {
      alert('Preencha todos os dados obrigatórios')
      return
    }

    if (!selectedShipping) {
      alert('Selecione uma opção de frete')
      return
    }

    setProcessing(true)

    try {
      // Criar pedido
      const order = addOrder({
        customer: {
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          cpf: customerCpf,
          zipCode,
          address,
          number,
          complement,
          neighborhood,
          city,
          state,
        },
        items,
        shipping: {
          service: selectedShipping,
          address: `${address}, ${number}${complement ? ` - ${complement}` : ''} - ${neighborhood}, ${city}/${state} - CEP: ${formatZipCode(zipCode)}`,
        },
        payment: {
          method: 'pending',
          status: 'pending',
        },
        totals: {
          subtotal,
          shipping: shippingCost,
          total,
        },
        status: 'pending',
      })

      // Limpar carrinho
      clearCart()

      // Redirecionar para página de sucesso
      router.push(`/order-success?orderId=${order.id}`)
    } catch (error) {
      console.error('Erro ao criar pedido:', error)
      alert('Erro ao finalizar pedido. Tente novamente.')
    } finally {
      setProcessing(false)
    }
  }

  // Redirecionar se carrinho estiver vazio
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Carrinho Vazio
          </h2>
          <p className="text-gray-600 mb-6">
            Adicione produtos ao carrinho para finalizar a compra
          </p>
          <Link href="/">
            <Button>Voltar para Loja</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">
            Finalizar Pedido
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-2 space-y-6">
            {/* Dados do Cliente */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-terracota" />
                Dados do Cliente
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                    placeholder="João Silva"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                    placeholder="joao@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CPF *
                  </label>
                  <input
                    type="text"
                    value={customerCpf}
                    onChange={(e) => setCustomerCpf(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                    placeholder="000.000.000-00"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Endereço e Frete */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-terracota" />
                Endereço de Entrega
              </h2>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    onBlur={() => {
                      if (validateZipCode(zipCode)) handleCalculateShipping()
                    }}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                    placeholder="00000-000"
                    maxLength={9}
                  />
                  <Button 
                    onClick={handleCalculateShipping}
                    disabled={loadingShipping}
                  >
                    {loadingShipping ? 'Calculando...' : 'Calcular Frete'}
                  </Button>
                </div>

                {shippingError && (
                  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    <AlertCircle className="h-4 w-4" />
                    {shippingError}
                  </div>
                )}

                {/* Opções de Frete */}
                {shippingServices.length > 0 && (
                  <div className="space-y-3 mt-4">
                    <p className="text-sm font-medium text-gray-700">
                      Selecione o frete:
                    </p>
                    {shippingServices.map((service) => (
                      <label
                        key={service.id}
                        className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedShipping?.id === service.id
                            ? 'border-terracota bg-terracota/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            checked={selectedShipping?.id === service.id}
                            onChange={() => setSelectedShipping(service)}
                            className="text-terracota focus:ring-terracota"
                          />
                          <div>
                            <p className="font-medium text-gray-900">
                              {service.name} - {service.company}
                            </p>
                            <p className="text-sm text-gray-600">
                              Entrega em até {service.deliveryTime} dias úteis
                            </p>
                          </div>
                        </div>
                        <span className="font-semibold text-gray-900">
                          {formatPrice(service.price)}
                        </span>
                      </label>
                    ))}

                    <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded-lg">
                      📦 Origem: Mirassol/SP (CEP {ORIGIN_CEP})
                    </div>
                  </div>
                )}

                {/* Campos de endereço (aparecem após calcular frete) */}
                {shippingServices.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Endereço
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                        placeholder="Rua, Av..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Número
                      </label>
                      <input
                        type="text"
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                        placeholder="123"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Complemento
                      </label>
                      <input
                        type="text"
                        value={complement}
                        onChange={(e) => setComplement(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                        placeholder="Apto, Bloco..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bairro
                      </label>
                      <input
                        type="text"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                        placeholder="Centro"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cidade
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                        placeholder="São Paulo"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Estado
                      </label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                        placeholder="SP"
                        maxLength={2}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Resumo do Pedido
              </h2>

              {/* CEP de Entrega (resumo) - onBlur dispara cálculo */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CEP de Entrega
                </label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  onBlur={() => {
                    if (validateZipCode(zipCode)) handleCalculateShipping()
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent"
                  placeholder="00000-000"
                  maxLength={9}
                />
                {loadingShipping && (
                  <p className="text-xs text-gray-500 mt-1">Calculando frete...</p>
                )}
                {shippingError && (
                  <p className="text-xs text-red-600 mt-1">{shippingError}</p>
                )}
              </div>

              {/* Opções de frete no resumo */}
              {shippingServices.length > 0 && (
                <div className="mb-4 space-y-2">
                  <p className="text-sm font-medium text-gray-700">Frete</p>
                  {shippingServices.map((s) => (
                    <label
                      key={s.id}
                      className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer text-sm ${
                        selectedShipping?.id === s.id
                          ? 'border-terracota bg-terracota/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="shipping"
                          checked={selectedShipping?.id === s.id}
                          onChange={() => setSelectedShipping(s)}
                          className="text-terracota"
                        />
                        <span className="font-medium">{s.name} ({s.company})</span>
                      </div>
                      <span className="font-semibold">
                        {formatPrice(s.price)} · {s.deliveryTime} dias
                      </span>
                    </label>
                  ))}
                </div>
              )}

              {/* Itens */}
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 line-clamp-2">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        Qtd: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frete</span>
                  <span className="font-medium">
                    {selectedShipping ? formatPrice(shippingCost) : 'A calcular'}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-terracota">{formatPrice(total)}</span>
                </div>
              </div>

              <Button
                onClick={handleFinishOrder}
                disabled={!selectedShipping || processing}
                className="w-full mt-6 h-12"
                size="lg"
              >
                {processing ? 'Processando...' : 'Finalizar Pedido'}
              </Button>

              <p className="text-xs text-center text-gray-500 mt-4">
                Ao finalizar, você será redirecionado para o pagamento
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
