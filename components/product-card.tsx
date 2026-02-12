'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { Product } from '@/data/products'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'
import { useCartStore } from '@/store/cart'
import { trackAddToCart } from '@/lib/analytics'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    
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
  }

  return (
    <Link href={`/product/${product.slug}`} className="group">
      <div className="overflow-hidden rounded-lg bg-white border border-gray-200 transition-all hover:shadow-lg hover:border-gray-300">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Discount Badge */}
          {product.originalPrice && (
            <div className="absolute top-2 right-2 bg-terracota text-white text-xs font-bold px-2 py-1 rounded-md">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            {product.category}
          </p>

          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>

          {/* Prices */}
          <div className="mb-3">
            {product.originalPrice && (
              <p className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </p>
            )}
            <p className="text-2xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              ou em até 12x no cartão
            </p>
          </div>

          {/* Button */}
          <Button 
            onClick={handleAddToCart}
            className="w-full"
            size="sm"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Adicionar ao Carrinho
          </Button>
        </div>
      </div>
    </Link>
  )
}
