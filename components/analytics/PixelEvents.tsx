'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { trackPageView } from '@/lib/analytics'

/**
 * Componente que escuta mudanças de rota e dispara eventos de PageView
 */
export function PixelEvents() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Constrói a URL completa
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
    
    // Dispara o evento de PageView
    trackPageView(url)
  }, [pathname, searchParams])

  // Este componente não renderiza nada
  return null
}
