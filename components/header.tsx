'use client'

import Link from 'next/link'
import { ShoppingBag, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cart'
import { useAuthStore } from '@/store/auth'

export function Header() {
  const { getItemsCount, toggleCart } = useCartStore()
  const { isAuthenticated, currentUser } = useAuthStore()
  const itemsCount = getItemsCount()

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b">
      {/* Top Bar */}
      <div className="bg-terracota text-white">
        <div className="container mx-auto px-4 py-2 text-center text-sm font-medium">
          🚚 Frete Grátis para todo o Brasil nas compras acima de R$ 149
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-3xl font-extrabold tracking-tight">
              <span className="text-gray-900">Habitt</span>
              <span className="relative">
                i
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-terracota"></span>
              </span>
            </div>
          </Link>

          {/* Navigation - Hidden on mobile, can be expanded later */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-sm font-medium text-gray-700 hover:text-terracota transition-colors"
            >
              Início
            </Link>
            <Link 
              href="#produtos" 
              className="text-sm font-medium text-gray-700 hover:text-terracota transition-colors"
            >
              Produtos
            </Link>
          </nav>

          {/* Minha Conta / Login */}
          <Link
            href="/conta"
            className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-gray-100 transition-colors text-gray-700"
          >
            <User className="h-5 w-5" />
            <span className="hidden sm:inline text-sm font-medium">
              {isAuthenticated() ? currentUser?.name?.split(' ')[0] || 'Conta' : 'Entrar'}
            </span>
          </Link>

          {/* Cart Button */}
          <button
            onClick={toggleCart}
            className="relative flex items-center space-x-2 rounded-lg px-3 py-2 hover:bg-gray-100 transition-colors"
            aria-label="Carrinho de compras"
          >
            <ShoppingBag className="h-6 w-6 text-gray-700" />
            {itemsCount > 0 && (
              <Badge className="absolute -right-2 -top-2 h-6 w-6 flex items-center justify-center p-0 text-xs">
                {itemsCount}
              </Badge>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
