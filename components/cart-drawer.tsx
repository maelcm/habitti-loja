'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { trackInitiateCheckout } from '@/lib/analytics'

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    getTotal,
    getFreeShippingProgress,
  } = useCartStore()

  const total = getTotal()
  const shippingProgress = getFreeShippingProgress()

  const handleCheckout = () => {
    // Dispara evento de início do checkout
    trackInitiateCheckout(
      items.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        category: item.category,
        quantity: item.quantity,
      })),
      total
    )

    // Redireciona para página de checkout
    window.location.href = '/checkout'
  }

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50 transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-xl transition-transform duration-300 ease-in-out flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-semibold">Carrinho de Compras</h2>
          <button
            onClick={closeCart}
            className="rounded-lg p-2 hover:bg-gray-100 transition-colors"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">Seu carrinho está vazio</p>
              <p className="text-sm text-gray-400 mt-2">
                Adicione produtos para começar suas compras
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-4 border-b last:border-b-0"
                >
                  {/* Product Image */}
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        aria-label="Remover item"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-gray-900 mt-1">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="rounded-md border border-gray-300 p-1 hover:bg-gray-100 transition-colors"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded-md border border-gray-300 p-1 hover:bg-gray-100 transition-colors"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t bg-gray-50 p-4 space-y-4">
            {/* Free Shipping Progress */}
            {shippingProgress.percentage < 100 ? (
              <div className="space-y-2">
                <p className="text-xs text-gray-600">
                  Faltam <span className="font-semibold text-terracota">{formatPrice(shippingProgress.remaining)}</span> para <span className="font-semibold">Frete Grátis</span>
                </p>
                <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className="h-full bg-terracota transition-all duration-300"
                    style={{ width: `${shippingProgress.percentage}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm font-medium text-green-600">
                <span className="text-lg">🎉</span>
                Você ganhou frete grátis!
              </div>
            )}

            {/* Total */}
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-base font-semibold">Total</span>
              <span className="text-2xl font-bold text-gray-900">
                {formatPrice(total)}
              </span>
            </div>

            {/* Checkout Button */}
            <Button 
              onClick={handleCheckout}
              className="w-full h-12 text-base font-semibold" 
              size="lg"
            >
              Finalizar Compra
            </Button>

            <p className="text-xs text-center text-gray-500">
              Pagamento seguro e protegido
            </p>
          </div>
        )}
      </div>
    </>
  )
}
