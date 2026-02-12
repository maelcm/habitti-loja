'use client'

import { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { hasConsent, setConsent } from '@/lib/analytics'

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    // Verifica se já existe consentimento
    const consent = hasConsent()
    
    // Mostra o banner apenas se não houver consentimento
    if (!consent && typeof window !== 'undefined') {
      // Pequeno delay para melhor UX
      setTimeout(() => setIsVisible(true), 1000)
    }
  }, [])

  const handleAccept = () => {
    setIsClosing(true)
    setConsent(true)
    
    // Aguarda a animação antes de esconder
    setTimeout(() => {
      setIsVisible(false)
      // Recarrega a página para ativar os pixels
      window.location.reload()
    }, 300)
  }

  const handleReject = () => {
    setIsClosing(true)
    setConsent(false)
    
    setTimeout(() => {
      setIsVisible(false)
    }, 300)
  }

  if (!isVisible) {
    return null
  }

  return (
    <>
      {/* Overlay escuro */}
      <div 
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isClosing ? 'opacity-0' : 'opacity-100'
        }`}
        onClick={handleReject}
      />

      {/* Banner */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-terracota shadow-2xl transition-transform duration-300 ${
          isClosing ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="container mx-auto px-4 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            {/* Ícone e Texto */}
            <div className="flex-1 flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <Cookie className="h-6 w-6 text-terracota" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">
                  🍪 Utilizamos Cookies
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Utilizamos cookies e tecnologias semelhantes para melhorar sua experiência, 
                  personalizar conteúdo, analisar nosso tráfego e oferecer recursos de redes sociais. 
                  Ao clicar em <strong>"Aceitar"</strong>, você concorda com nossa{' '}
                  <a href="/politica-privacidade" className="text-terracota hover:underline font-medium">
                    Política de Privacidade
                  </a>{' '}
                  e o uso de cookies para fins analíticos e de marketing, em conformidade com a LGPD.
                </p>
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                onClick={handleReject}
                variant="outline"
                className="w-full sm:w-auto border-gray-300 hover:bg-gray-50"
              >
                <X className="mr-2 h-4 w-4" />
                Recusar
              </Button>
              <Button
                onClick={handleAccept}
                className="w-full sm:w-auto min-w-[140px] shadow-lg hover:shadow-xl"
              >
                Aceitar Cookies
              </Button>
            </div>
          </div>

          {/* Link para gerenciar cookies */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center md:text-left">
              Você pode gerenciar suas preferências de cookies a qualquer momento nas{' '}
              <button 
                onClick={() => {
                  // Limpa o cookie e recarrega
                  setConsent(false)
                  window.location.reload()
                }}
                className="text-terracota hover:underline font-medium"
              >
                configurações de cookies
              </button>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
