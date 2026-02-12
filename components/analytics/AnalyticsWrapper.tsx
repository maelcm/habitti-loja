'use client'

import { Suspense } from 'react'
import { FacebookPixel } from './FacebookPixel'
import { TikTokPixel } from './TikTokPixel'
import { PixelEvents } from './PixelEvents'
import { CookieBanner } from './CookieBanner'

/**
 * Wrapper que envolve toda a aplicação com analytics e LGPD
 * Deve ser incluído no layout principal
 */
export function AnalyticsWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      
      {/* Pixels de Analytics (só carregam com consentimento) */}
      <FacebookPixel />
      <TikTokPixel />
      
      {/* Sistema de rastreamento de eventos de navegação */}
      <Suspense fallback={null}>
        <PixelEvents />
      </Suspense>
      
      {/* Banner de Consentimento LGPD */}
      <CookieBanner />
    </>
  )
}
