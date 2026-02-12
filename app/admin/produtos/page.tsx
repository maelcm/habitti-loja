'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Package,
  ArrowLeft,
  Search,
  Truck,
  Box,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { products } from '@/data/products'
import { formatPrice } from '@/lib/utils'
import { requiresFreightShipping } from '@/data/products'

export default function ProdutosPage() {
  const [search, setSearch] = useState('')

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  )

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-purple-500 p-3 rounded-lg text-white">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Gestão de Produtos
                </h1>
                <p className="text-sm text-gray-600">
                  {products.length} produtos no catálogo
                </p>
              </div>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar produto..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Produto
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Categoria
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Preço
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Dimensões
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Envio
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => {
                  const needsFreight = requiresFreightShipping(product.weight, product.dimensions)
                  return (
                    <tr
                      key={product.id}
                      className="border-b last:border-0 hover:bg-gray-50"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {product.name}
                            </p>
                            <p className="text-xs text-gray-500">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        {product.category}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-900">
                          {formatPrice(product.price)}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">
                        <span className="inline-flex items-center gap-1">
                          <Box className="h-4 w-4" />
                          {product.dimensions.length}×{product.dimensions.width}×
                          {product.dimensions.height} cm
                          <br />
                          <span className="text-xs">
                            {product.weight} kg
                          </span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {needsFreight ? (
                          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                            <Truck className="h-3 w-3 mr-1" />
                            Transportadora
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            Correios
                          </Badge>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <Link href={`/product/${product.slug}`} target="_blank">
                          <Button variant="outline" size="sm">
                            Ver na loja
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              Nenhum produto encontrado para &quot;{search}&quot;
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
