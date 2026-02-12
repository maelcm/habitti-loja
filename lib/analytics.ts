import Cookies from 'js-cookie'

// Cookie de consentimento LGPD
const COOKIE_CONSENT_KEY = 'COOKIE_CONSENT'

export function hasConsent(): boolean {
  return Cookies.get(COOKIE_CONSENT_KEY) === 'true'
}

export function setConsent(value: boolean): void {
  Cookies.set(COOKIE_CONSENT_KEY, value.toString(), { 
    expires: 365, // 1 ano
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production'
  })
}

// Tipos de eventos
export interface AnalyticsProduct {
  id: string
  name: string
  price: number
  category?: string
  quantity?: number
}

export interface PurchaseData {
  transactionId: string
  value: number
  currency: string
  items: AnalyticsProduct[]
}

// Declaração global para evitar erros TypeScript
declare global {
  interface Window {
    fbq?: (
      action: string,
      event: string,
      data?: Record<string, unknown>
    ) => void
    ttq?: {
      track: (event: string, data?: Record<string, unknown>) => void
      page: () => void
      load: (pixelId: string, options?: Record<string, unknown>) => void
    }
  }
}

/**
 * Dispara evento de PageView em todos os pixels
 */
export function trackPageView(url?: string): void {
  if (!hasConsent()) return

  const pageData = url ? { page_path: url } : undefined

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', 'PageView', pageData)
  }

  // TikTok Pixel
  if (window.ttq) {
    window.ttq.page()
  }

  console.log('📊 Analytics: PageView tracked', url || 'current page')
}

/**
 * Dispara evento de ViewContent (visualização de produto)
 */
export function trackViewContent(product: AnalyticsProduct): void {
  if (!hasConsent()) return

  const eventData = {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price,
    currency: 'BRL',
  }

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', 'ViewContent', eventData)
  }

  // TikTok Pixel
  if (window.ttq) {
    window.ttq.track('ViewContent', {
      content_id: product.id,
      content_name: product.name,
      content_type: 'product',
      value: product.price,
      currency: 'BRL',
    })
  }

  console.log('📊 Analytics: ViewContent tracked', product.name)
}

/**
 * Dispara evento de AddToCart
 */
export function trackAddToCart(product: AnalyticsProduct): void {
  if (!hasConsent()) return

  const eventData = {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price,
    currency: 'BRL',
  }

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', 'AddToCart', eventData)
  }

  // TikTok Pixel
  if (window.ttq) {
    window.ttq.track('AddToCart', {
      content_id: product.id,
      content_name: product.name,
      content_type: 'product',
      quantity: product.quantity || 1,
      value: product.price,
      currency: 'BRL',
    })
  }

  console.log('📊 Analytics: AddToCart tracked', product.name)
}

/**
 * Dispara evento de InitiateCheckout (início do checkout)
 */
export function trackInitiateCheckout(items: AnalyticsProduct[], totalValue: number): void {
  if (!hasConsent()) return

  const eventData = {
    content_ids: items.map(item => item.id),
    contents: items.map(item => ({
      id: item.id,
      quantity: item.quantity || 1,
    })),
    value: totalValue,
    currency: 'BRL',
    num_items: items.reduce((sum, item) => sum + (item.quantity || 1), 0),
  }

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', 'InitiateCheckout', eventData)
  }

  // TikTok Pixel
  if (window.ttq) {
    window.ttq.track('InitiateCheckout', {
      contents: items.map(item => ({
        content_id: item.id,
        content_name: item.name,
        quantity: item.quantity || 1,
      })),
      value: totalValue,
      currency: 'BRL',
    })
  }

  console.log('📊 Analytics: InitiateCheckout tracked', { items: items.length, value: totalValue })
}

/**
 * Dispara evento de Purchase (conversão)
 */
export function trackPurchase(data: PurchaseData): void {
  if (!hasConsent()) return

  const eventData = {
    content_ids: data.items.map(item => item.id),
    contents: data.items.map(item => ({
      id: item.id,
      quantity: item.quantity || 1,
    })),
    value: data.value,
    currency: data.currency,
    transaction_id: data.transactionId,
  }

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', 'Purchase', eventData)
  }

  // TikTok Pixel
  if (window.ttq) {
    window.ttq.track('CompletePayment', {
      contents: data.items.map(item => ({
        content_id: item.id,
        content_name: item.name,
        quantity: item.quantity || 1,
      })),
      value: data.value,
      currency: data.currency,
    })
  }

  console.log('📊 Analytics: Purchase tracked', { 
    transactionId: data.transactionId, 
    value: data.value 
  })
}

/**
 * Evento customizado genérico
 */
export function trackCustomEvent(eventName: string, data?: Record<string, unknown>): void {
  if (!hasConsent()) return

  // Facebook Pixel
  if (window.fbq) {
    window.fbq('track', eventName, data)
  }

  // TikTok Pixel
  if (window.ttq) {
    window.ttq.track(eventName, data)
  }

  console.log('📊 Analytics: Custom event tracked', eventName, data)
}
