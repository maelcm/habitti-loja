'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ShoppingCart, Truck, Shield, CreditCard, AlertTriangle } from 'lucide-react'
import { Product, requiresFreightShipping } from '@/data/products'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { formatPrice, calculateInstallments } from '@/lib/utils'
import { useCartStore } from '@/store/cart'
import { trackAddToCart, trackViewContent } from '@/lib/analytics'

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  // Dispara evento de visualização de produto
  useEffect(() => {
    trackViewContent({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
    })
  }, [product])

  const handleAddToCart = () => {
    setIsAdding(true)
    
    // Adiciona ao carrinho
    addItem(product)
    
    // Dispara evento de analytics
    trackAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      quantity: 1,
    })
    
    setTimeout(() => setIsAdding(false), 500)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  // Verifica se precisa de transportadora
  const needsFreightCompany = requiresFreightShipping(product.weight, product.dimensions)

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Voltar
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {discount > 0 && (
              <div className="absolute top-4 right-4 bg-terracota text-white text-sm font-bold px-3 py-1.5 rounded-md">
                -{discount}%
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Category */}
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
              {product.category}
            </p>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Prices */}
            <div className="mb-6">
              {product.originalPrice && (
                <p className="text-lg text-gray-400 line-through">
                  De {formatPrice(product.originalPrice)}
                </p>
              )}
              <p className="text-4xl font-bold text-gray-900 mb-1">
                {formatPrice(product.price)}
              </p>
              <p className="text-sm text-gray-600">
                ou {calculateInstallments(product.price)}
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-700 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Alerta de Transportadora */}
            {needsFreightCompany && (
              <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-orange-900 mb-1">
                    Este item requer envio via Transportadora
                  </p>
                  <p className="text-sm text-orange-800">
                    Devido às dimensões do produto (soma &gt; 200cm ou lado &gt; 100cm), 
                    o envio será feito por transportadora especializada. O prazo de entrega 
                    pode ser maior que o convencional.
                  </p>
                  <p className="text-xs text-orange-700 mt-2">
                    📦 Dimensões: {product.dimensions.length}×{product.dimensions.width}×{product.dimensions.height} cm | 
                    Peso: {product.weight} kg
                  </p>
                </div>
              </div>
            )}

            {/* Benefits */}
            <div className="space-y-3 mb-8 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="h-5 w-5 text-terracota flex-shrink-0" />
                <span>Frete grátis acima de R$ 149</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CreditCard className="h-5 w-5 text-terracota flex-shrink-0" />
                <span>Parcelamento em até 12x sem juros</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-5 w-5 text-terracota flex-shrink-0" />
                <span>Compra 100% segura e protegida</span>
              </div>
            </div>

            {/* Add to Cart Button - Desktop */}
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              size="lg"
              className="w-full h-14 text-base font-semibold mb-4 hidden lg:flex"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {isAdding ? 'Adicionado!' : 'Adicionar ao Carrinho'}
            </Button>

            {/* Accordion */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="features">
                <AccordionTrigger>Características</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-terracota mt-1">•</span>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="shipping">
                <AccordionTrigger>Envio e Entrega</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p>• Frete grátis para compras acima de R$ 149</p>
                    <p>• Prazo de entrega: 7 a 14 dias úteis</p>
                    <p>• Enviamos para todo o Brasil</p>
                    <p>• Você receberá o código de rastreamento por e-mail</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="return">
                <AccordionTrigger>Trocas e Devoluções</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p>• 7 dias para arrependimento (a partir do recebimento)</p>
                    <p>• Produto deve estar sem uso e na embalagem original</p>
                    <p>• Reembolso em até 14 dias úteis</p>
                    <p>• Entre em contato: contato@habitti.com.br</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Sticky Add to Cart - Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 lg:hidden z-40">
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          size="lg"
          className="w-full h-14 text-base font-semibold"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          {isAdding ? 'Adicionado!' : 'Adicionar ao Carrinho'}
        </Button>
      </div>
    </div>
  )
}
